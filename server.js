const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const SITE_URL = String(process.env.SITE_URL || '').replace(/\/+$/, '');
const GOOGLE_SITE_VERIFICATION = String(process.env.GOOGLE_SITE_VERIFICATION || '').trim();
const ADMIN_PASSWORD = String(process.env.ADMIN_PASSWORD || 'kinokh2026');
const GITHUB_TOKEN = String(process.env.GITHUB_TOKEN || '').trim();
const GITHUB_REPO = String(process.env.GITHUB_REPO || 'pozzbin2025-dev/kinokh').trim();
const GITHUB_BRANCH = String(process.env.GITHUB_BRANCH || 'main').trim();
const IS_CLOUD_EPHEMERAL = Boolean(process.env.RENDER || process.env.FLY_APP_NAME || process.env.RAILWAY_ENVIRONMENT);

// Optional Cloudflare R2 (S3-compatible) permanent cloud video & poster storage (0 dependencies!)
const R2_ACCOUNT_ID = String(process.env.R2_ACCOUNT_ID || '').trim();
const R2_ENDPOINT = String(
  process.env.R2_ENDPOINT || (R2_ACCOUNT_ID ? `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com` : '')
)
  .trim()
  .replace(/\/+$/, '');
const R2_ACCESS_KEY_ID = String(process.env.R2_ACCESS_KEY_ID || '').trim();
const R2_SECRET_ACCESS_KEY = String(process.env.R2_SECRET_ACCESS_KEY || '').trim();
const R2_BUCKET = String(process.env.R2_BUCKET || '').trim();
const R2_PUBLIC_URL = String(process.env.R2_PUBLIC_URL || '')
  .trim()
  .replace(/\/+$/, '');
const R2_ENABLED = Boolean(R2_ENDPOINT && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY && R2_BUCKET && R2_PUBLIC_URL);
const REMOTE_SYNC_URL = String(process.env.KINOKH_REMOTE_URL || 'https://kinokh-cinema.onrender.com').trim().replace(/\/+$/, '');
let runtimeVideoOrigin = String(process.env.VIDEO_ORIGIN || '').trim().replace(/\/+$/, '');

const githubSyncState = {
  enabled: Boolean(GITHUB_TOKEN && GITHUB_REPO),
  lastSyncAt: null,
  lastError: null,
  syncing: false,
  timer: null,
  queue: Promise.resolve(),
};
const ADMIN_COOKIE_NAME = 'kinokh_admin';
const VIP_COOKIE_NAME = 'kinokh_vip';
const ADMIN_SECRET = crypto
  .createHash('sha256')
  .update(`kinokh-owner-session:${ADMIN_PASSWORD}`)
  .digest('hex');
const VIP_SECRET = crypto
  .createHash('sha256')
  .update(`kinokh-vip-session:${ADMIN_PASSWORD}`)
  .digest('hex');

const loginAttempts = new Map(); // ip -> { count, resetAt }

function parseCookies(req) {
  const header = String(req.headers.cookie || '');
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) {
      try {
        out[k] = decodeURIComponent(v);
      } catch {
        out[k] = v;
      }
    }
  });
  return out;
}

function createAdminToken() {
  const exp = Date.now() + 30 * 24 * 60 * 60 * 1000; // 30 days
  const payload = `owner.${exp}`;
  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function isAdminRequest(req) {
  try {
    const cookies = parseCookies(req);
    const token = cookies[ADMIN_COOKIE_NAME];
    if (!token) return false;
    const parts = token.split('.');
    if (parts.length !== 3 || parts[0] !== 'owner') return false;
    const exp = Number(parts[1]);
    if (!Number.isFinite(exp) || Date.now() > exp) return false;
    const payload = `${parts[0]}.${parts[1]}`;
    const expected = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('hex');
    const a = Buffer.from(parts[2], 'utf8');
    const b = Buffer.from(expected, 'utf8');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

function requireAdmin(req, res) {
  if (isAdminRequest(req)) return true;
  sendJson(res, 401, { error: 'Owner login required (ទាល់តែម្ចាស់វេបសាយទើបអាចប្រើមុខងារនេះបាន)' });
  return false;
}

function isAuthorizedAdmin(req) {
  if (isAdminRequest(req)) return true;
  const hdrPass = req.headers['x-admin-password'];
  return Boolean(hdrPass && safeComparePassword(hdrPass, ADMIN_PASSWORD));
}

function requireAdminOrHeader(req, res) {
  if (isAuthorizedAdmin(req)) return true;
  sendJson(res, 401, { error: 'Owner authentication required' });
  return false;
}

function safeComparePassword(input, expected) {
  const a = crypto.createHash('sha256').update(String(input || '')).digest();
  const b = crypto.createHash('sha256').update(String(expected || '')).digest();
  return crypto.timingSafeEqual(a, b);
}

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');
const POSTERS_DIR = path.join(PUBLIC_DIR, 'assets', 'posters');

const MOVIES_FILE = path.join(DATA_DIR, 'movies.json');
const STATE_FILE = path.join(DATA_DIR, 'user-state.json');
const REQUESTS_FILE = path.join(DATA_DIR, 'requests.json');
const VIP_FILE = path.join(DATA_DIR, 'vip-data.json');

// Ensure directories exist
for (const dir of [PUBLIC_DIR, DATA_DIR, VIDEOS_DIR, POSTERS_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.vtt': 'text/vtt; charset=utf-8',
  '.srt': 'text/plain; charset=utf-8',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ogg': 'video/ogg',
  '.mkv': 'video/x-matroska',
  '.m4v': 'video/mp4',
  '.mov': 'video/quicktime',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.apk': 'application/vnd.android.package-archive',
};

const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mkv', '.m4v', '.mov', '.ogg']);
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

function r2EncodeRfc3986(str) {
  return encodeURIComponent(str).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

function r2Hmac(key, data) {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function streamUploadToR2(req, key, contentType) {
  return new Promise((resolve, reject) => {
    try {
      const endpointUrl = new URL(R2_ENDPOINT);
      const host = endpointUrl.host;
      const now = new Date();
      const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
      const dateStamp = amzDate.slice(0, 8);
      const region = 'auto';
      const service = 's3';
      const encodedKey = key.split('/').map(r2EncodeRfc3986).join('/');
      const canonicalUri = `/${r2EncodeRfc3986(R2_BUCKET)}/${encodedKey}`;

      const canonicalHeaders =
        `content-type:${contentType}\n` +
        `host:${host}\n` +
        `x-amz-content-sha256:UNSIGNED-PAYLOAD\n` +
        `x-amz-date:${amzDate}\n`;
      const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';
      const canonicalRequest = [
        'PUT',
        canonicalUri,
        '',
        canonicalHeaders,
        signedHeaders,
        'UNSIGNED-PAYLOAD',
      ].join('\n');

      const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
      const stringToSign = [
        'AWS4-HMAC-SHA256',
        amzDate,
        credentialScope,
        crypto.createHash('sha256').update(canonicalRequest, 'utf8').digest('hex'),
      ].join('\n');

      const kDate = r2Hmac(`AWS4${R2_SECRET_ACCESS_KEY}`, dateStamp);
      const kRegion = r2Hmac(kDate, region);
      const kService = r2Hmac(kRegion, service);
      const kSigning = r2Hmac(kService, 'aws4_request');
      const signature = crypto.createHmac('sha256', kSigning).update(stringToSign, 'utf8').digest('hex');
      const authorization = `AWS4-HMAC-SHA256 Credential=${R2_ACCESS_KEY_ID}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

      const headers = {
        Host: host,
        'Content-Type': contentType,
        'x-amz-content-sha256': 'UNSIGNED-PAYLOAD',
        'x-amz-date': amzDate,
        Authorization: authorization,
      };
      if (req.headers['content-length']) {
        headers['Content-Length'] = req.headers['content-length'];
      }

      const r2Req = https.request(
        {
          protocol: endpointUrl.protocol,
          hostname: endpointUrl.hostname,
          port: endpointUrl.port || 443,
          method: 'PUT',
          path: canonicalUri,
          headers,
        },
        (r2Res) => {
          const chunks = [];
          r2Res.on('data', (c) => chunks.push(c));
          r2Res.on('end', () => {
            if (r2Res.statusCode >= 200 && r2Res.statusCode < 300) {
              resolve({ url: `${R2_PUBLIC_URL}/${encodedKey}` });
            } else {
              const errBody = Buffer.concat(chunks).toString('utf8').slice(0, 300);
              reject(new Error(`R2 upload failed (${r2Res.statusCode}): ${errBody}`));
            }
          });
        }
      );

      r2Req.on('error', (err) => reject(new Error(`R2 network error: ${err.message}`)));
      req.on('error', (err) => {
        r2Req.destroy();
        reject(err);
      });
      req.pipe(r2Req);
    } catch (err) {
      reject(err);
    }
  });
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJsonSafe(filePath, data) {
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function sendJson(res, status, data) {
  const raw = Buffer.from(JSON.stringify(data), 'utf8');
  if (res._acceptsGzip && raw.length > 2048) {
    zlib.gzip(raw, (err, zipped) => {
      if (err) {
        res.writeHead(status, {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': raw.length,
          'Cache-Control': 'no-cache',
        });
        res.end(raw);
        return;
      }
      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Encoding': 'gzip',
        'Content-Length': zipped.length,
        Vary: 'Accept-Encoding',
        'Cache-Control': 'no-cache',
      });
      res.end(zipped);
    });
    return;
  }
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': raw.length,
    'Cache-Control': 'no-cache',
  });
  res.end(raw);
}

function readRequestBody(req, maxBytes = 5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function readJsonBody(req) {
  const raw = await readRequestBody(req);
  if (!raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch {
    const err = new Error('Invalid JSON payload');
    err.statusCode = 400;
    throw err;
  }
}

function isWithinDir(targetPath, baseDir) {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + path.sep);
}

function sanitizeFilename(name, fallbackExt = '') {
  const base = path.basename(String(name || 'file'));
  const ext = path.extname(base).toLowerCase() || fallbackExt;
  const stem = path.basename(base, path.extname(base))
    .replace(/[^a-zA-Z0-9\u1780-\u17FF_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'media';
  return `${stem}-${Date.now().toString(36)}${ext}`;
}

function streamFileWithRange(req, res, filePath) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('File not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const match = /bytes=(\d*)-(\d*)/.exec(range);
      if (!match) {
        res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), fileSize - 1) : Math.min(start + 4 * 1024 * 1024 - 1, fileSize - 1);

      if (start >= fileSize || start > end || Number.isNaN(start) || Number.isNaN(end)) {
        res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(filePath, { start, end });
      stream.on('error', () => res.destroy());
      stream.pipe(res);
    } else {
      const isMutableAsset = ext === '.html' || ext === '.css' || ext === '.js';
      const isImageAsset = IMAGE_EXTS.has(ext);
      res.writeHead(200, {
        'Content-Length': fileSize,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges',
        'Cache-Control': VIDEO_EXTS.has(ext)
          ? 'public, max-age=3600'
          : isImageAsset
            ? 'public, max-age=86400'
            : isMutableAsset
              ? 'no-cache'
              : 'public, max-age=600',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(filePath);
      stream.on('error', () => res.destroy());
      stream.pipe(res);
    }
  });
}

function normalizeKhmerDigits(str) {
  return String(str || '').replace(/[\u17E0-\u17E9]/g, (ch) => String(ch.charCodeAt(0) - 0x17e0));
}

function extractEpisodeNumber(filename, fallbackIdx = 0) {
  const stem = normalizeKhmerDigits(path.basename(String(filename || ''), path.extname(String(filename || ''))));
  const explicit = /(?:ep|episode|ភាគ|part|e|p)\s*[-_.:#]?\s*(\d{1,4})/i.exec(stem);
  if (explicit) return parseInt(explicit[1], 10);
  const leading = /^\s*(\d{1,4})(?:\D|$)/.exec(stem);
  if (leading) return parseInt(leading[1], 10);
  const anyNum = /(\d{1,4})/.exec(stem);
  if (anyNum) return parseInt(anyNum[1], 10);
  return fallbackIdx + 1;
}

function compareEpisodeFiles(nameA, nameB) {
  const numA = extractEpisodeNumber(nameA, 99999);
  const numB = extractEpisodeNumber(nameB, 99999);
  if (numA !== numB) return numA - numB;
  return normalizeKhmerDigits(nameA).localeCompare(normalizeKhmerDigits(nameB), undefined, { numeric: true, sensitivity: 'base' });
}

function getLocalVideos() {
  try {
    return fs.readdirSync(VIDEOS_DIR, { withFileTypes: true })
      .filter((d) => d.isFile() && VIDEO_EXTS.has(path.extname(d.name).toLowerCase()))
      .map((d) => {
        const filename = d.name;
        const fullPath = path.join(VIDEOS_DIR, filename);
        const stat = fs.statSync(fullPath);
        return {
          filename,
          url: `/videos/${encodeURIComponent(filename)}`,
          size: stat.size,
          modifiedAt: stat.mtime.toISOString(),
        };
      });
  } catch {
    return [];
  }
}

function getLocalFolders() {
  try {
    return fs.readdirSync(VIDEOS_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => {
        const folderName = d.name;
        const folderPath = path.join(VIDEOS_DIR, folderName);
        const entries = fs.readdirSync(folderPath, { withFileTypes: true }).filter((f) => f.isFile());
        const videoNames = entries
          .filter((f) => VIDEO_EXTS.has(path.extname(f.name).toLowerCase()))
          .map((f) => f.name)
          .sort(compareEpisodeFiles);
        if (!videoNames.length) return null;

        const posterEntry = entries.find((f) => IMAGE_EXTS.has(path.extname(f.name).toLowerCase()));
        let totalSize = 0;
        const episodes = videoNames.map((file, idx) => {
          const stat = fs.statSync(path.join(folderPath, file));
          totalSize += stat.size;
          const num = extractEpisodeNumber(file, idx);
          return {
            filename: file,
            number: num,
            url: `/videos/${encodeURIComponent(folderName)}/${encodeURIComponent(file)}`,
            size: stat.size,
          };
        });

        return {
          folderName,
          episodeCount: episodes.length,
          totalSize,
          posterUrl: posterEntry
            ? `/videos/${encodeURIComponent(folderName)}/${encodeURIComponent(posterEntry.name)}`
            : '',
          episodes,
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function getOrigin(req) {
  if (SITE_URL) return SITE_URL;
  const proto = (req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim();
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHtml(req, pathname) {
  const indexPath = path.join(PUBLIC_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) return null;
  let html = fs.readFileSync(indexPath, 'utf8');

  const origin = getOrigin(req);
  const watchMatch = /^\/watch\/([^/]+)$/.exec(pathname);
  const movies = getMovies();
  const movie = watchMatch ? movies.find((m) => m.id === watchMatch[1]) : null;

  const pageTitle = movie
    ? `${movie.titleKh}${movie.titleEn && movie.titleEn !== movie.titleKh ? ` (${movie.titleEn})` : ''} — KinoKH`
    : 'KinoKH — រោងកុនអនឡាញពេញអេក្រង់ | Watch Movies & Series HD & 2K';
  const pageDesc = movie
    ? String(movie.synopsisKh || movie.synopsisEn || 'ទស្សនាភាពយន្ត និងរឿងភាគកម្រិតច្បាស់ 2K QHD លើ KinoKH។').slice(0, 165)
    : 'KinoKH — វេបសាយទស្សនាភាពយន្ត រឿងបុរាណខ្មែរ រឿងភាគ និងគំនូរជីវចលពេញអេក្រង់ កម្រិតច្បាស់ 2K QHD ជាមួយនិយាយខ្មែរ AI និងអក្សររត់ខ្មែរ។';
  const canonicalUrl = movie ? `${origin}/watch/${encodeURIComponent(movie.id)}` : `${origin}/`;
  const rawPoster = movie?.backdrop || movie?.poster || '/assets/posters/angkor-shadow.jpg';
  const ogImage = /^https?:\/\//i.test(rawPoster) ? rawPoster : `${origin}${rawPoster.startsWith('/') ? '' : '/'}${rawPoster}`;

  const schemaObj = movie
    ? {
        '@context': 'https://schema.org',
        '@type': movie.episodes?.length || movie.type === 'series' || movie.type === 'anime' ? 'TVSeries' : 'Movie',
        name: movie.titleKh || movie.titleEn,
        alternateName: movie.titleEn || undefined,
        description: pageDesc,
        image: ogImage,
        url: canonicalUrl,
        datePublished: movie.year ? `${movie.year}-01-01` : undefined,
        genre: movie.genres || undefined,
        numberOfEpisodes: movie.episodes?.length || undefined,
        aggregateRating: movie.rating
          ? {
              '@type': 'AggregateRating',
              ratingValue: Number(movie.rating).toFixed(1),
              bestRating: '10',
              ratingCount: Math.max(10, Number(movie.likes) || 10),
            }
          : undefined,
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'KinoKH',
        alternateName: 'KinoKH Cinema',
        url: `${origin}/`,
        description: pageDesc,
        inLanguage: ['km', 'en'],
        sameAs: [
          'https://www.facebook.com/profile.php?id=61597156335354',
          'https://www.youtube.com/channel/UCTpgSJMKSiabwsJbV8T1PWA',
        ],
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      };

  const verificationTag = GOOGLE_SITE_VERIFICATION
    ? `  <meta name="google-site-verification" content="${escapeAttr(GOOGLE_SITE_VERIFICATION)}" />\n`
    : '';

  const dynamicSeoBlock = [
    `  <title>${escapeXml(pageTitle)}</title>`,
    `  <meta name="description" content="${escapeAttr(pageDesc)}" />`,
    `  <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    `  <meta property="og:type" content="${movie ? 'video.movie' : 'website'}" />`,
    `  <meta property="og:site_name" content="KinoKH" />`,
    `  <meta property="og:title" content="${escapeAttr(pageTitle)}" />`,
    `  <meta property="og:description" content="${escapeAttr(pageDesc)}" />`,
    `  <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    `  <meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${escapeAttr(pageTitle)}" />`,
    `  <meta name="twitter:description" content="${escapeAttr(pageDesc)}" />`,
    `  <meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    verificationTag.trimEnd(),
    `  <script type="application/ld+json">${JSON.stringify(schemaObj).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n');

  html = html.replace(/<!-- SEO_DYNAMIC_START -->[\s\S]*?<!-- SEO_DYNAMIC_END -->/, dynamicSeoBlock);
  return html;
}

function githubHeaders() {
  return {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'KinoKH-Cinema-Server',
    'Content-Type': 'application/json',
  };
}

async function githubUpsertFile(repoPath, contentBuffer, commitMessage, attempt = 0) {
  if (!githubSyncState.enabled) return false;
  const encodedPath = repoPath.split('/').map(encodeURIComponent).join('/');
  const apiUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/${encodedPath}`;

  let sha;
  try {
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(GITHUB_BRANCH)}`, {
      headers: githubHeaders(),
    });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }
  } catch {
    // file may not exist yet
  }

  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers: githubHeaders(),
    body: JSON.stringify({
      message: commitMessage,
      content: Buffer.from(contentBuffer).toString('base64'),
      branch: GITHUB_BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });

  if (putRes.status === 409 && attempt < 2) {
    return githubUpsertFile(repoPath, contentBuffer, commitMessage, attempt + 1);
  }
  if (!putRes.ok) {
    const errText = await putRes.text().catch(() => '');
    throw new Error(`GitHub sync HTTP ${putRes.status}: ${errText.slice(0, 180)}`);
  }
  return true;
}

async function syncMoviesFromGithubOnStart() {
  if (!githubSyncState.enabled) return;
  try {
    const apiUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/data/movies.json?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
    const res = await fetch(apiUrl, { headers: githubHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    if (data.content) {
      const decoded = Buffer.from(data.content, 'base64').toString('utf8');
      const parsed = JSON.parse(decoded);
      if (Array.isArray(parsed)) {
        writeJsonSafe(MOVIES_FILE, parsed);
        githubSyncState.lastSyncAt = new Date().toISOString();
        console.log(`☁️  Loaded ${parsed.length} titles from GitHub (${GITHUB_REPO})`);
      }
    }
    if (!runtimeVideoOrigin) {
      const originUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/data/video-origin.json?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
      const oRes = await fetch(originUrl, { headers: githubHeaders() });
      if (oRes.ok) {
        const oData = await oRes.json();
        if (oData.content) {
          const parsedOrigin = JSON.parse(Buffer.from(oData.content, 'base64').toString('utf8'));
          if (parsedOrigin?.videoOrigin && /^https?:\/\//i.test(parsedOrigin.videoOrigin)) {
            runtimeVideoOrigin = String(parsedOrigin.videoOrigin).trim().replace(/\/+$/, '');
            console.log(`🎥 Loaded Video Origin from GitHub: ${runtimeVideoOrigin}`);
          }
        }
      }
    }
    const reqUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/data/requests.json?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
    const rRes = await fetch(reqUrl, { headers: githubHeaders() });
    if (rRes.ok) {
      const rData = await rRes.json();
      if (rData.content) {
        const parsedReqs = JSON.parse(Buffer.from(rData.content, 'base64').toString('utf8'));
        if (Array.isArray(parsedReqs)) {
          writeJsonSafe(REQUESTS_FILE, parsedReqs);
        }
      }
    }
    const vipUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/data/vip-data.json?ref=${encodeURIComponent(GITHUB_BRANCH)}`;
    const vRes = await fetch(vipUrl, { headers: githubHeaders() });
    if (vRes.ok) {
      const vData = await vRes.json();
      if (vData.content) {
        const parsedVip = JSON.parse(Buffer.from(vData.content, 'base64').toString('utf8'));
        if (parsedVip && typeof parsedVip === 'object') {
          writeJsonSafe(VIP_FILE, parsedVip);
        }
      }
    }
  } catch (err) {
    githubSyncState.lastError = err.message;
    console.error('[GitHub Boot Sync Warning]', err.message);
  }
}

function scheduleGithubMoviesSync(commitMessage = 'Auto-save movies catalog from KinoKH') {
  if (!githubSyncState.enabled) return;
  clearTimeout(githubSyncState.timer);
  githubSyncState.timer = setTimeout(() => {
    githubSyncState.queue = githubSyncState.queue.then(async () => {
      githubSyncState.syncing = true;
      try {
        const raw = fs.readFileSync(MOVIES_FILE);
        await githubUpsertFile('data/movies.json', raw, commitMessage);
        githubSyncState.lastSyncAt = new Date().toISOString();
        githubSyncState.lastError = null;
        console.log('☁️  Auto-saved data/movies.json to GitHub');
      } catch (err) {
        githubSyncState.lastError = err.message;
        console.error('[GitHub Auto-Save Error]', err.message);
      } finally {
        githubSyncState.syncing = false;
      }
    });
  }, 1200);
}

let remoteSyncTimer = null;
function scheduleRemoteCatalogSync() {
  if (IS_CLOUD_EPHEMERAL || !REMOTE_SYNC_URL) return;
  clearTimeout(remoteSyncTimer);
  remoteSyncTimer = setTimeout(async () => {
    try {
      const movies = getMovies();
      const res = await fetch(`${REMOTE_SYNC_URL}/api/admin/sync-catalog`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: ADMIN_PASSWORD, movies }),
        signal: AbortSignal.timeout(20000),
      });
      if (res.ok) {
        console.log(`☁️  Synced ${movies.length} movies from Local PC -> ${REMOTE_SYNC_URL}`);
      }
    } catch (err) {
      console.error('[Remote Catalog Sync Warning]', err.message);
    }
  }, 1500);
}

function pushRemotePosterSync(safeName, targetPath) {
  if (IS_CLOUD_EPHEMERAL || !REMOTE_SYNC_URL) return;
  setImmediate(async () => {
    try {
      const buf = fs.readFileSync(targetPath);
      await fetch(`${REMOTE_SYNC_URL}/api/admin/sync-poster`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: ADMIN_PASSWORD,
          filename: safeName,
          dataBase64: buf.toString('base64'),
        }),
        signal: AbortSignal.timeout(20000),
      });
      console.log(`🖼️  Synced poster ${safeName} -> ${REMOTE_SYNC_URL}`);
    } catch (err) {
      console.error('[Remote Poster Sync Warning]', err.message);
    }
  });
}

function getMovies() {
  return readJsonSafe(MOVIES_FILE, []);
}

function saveMovies(movies, commitMessage) {
  writeJsonSafe(MOVIES_FILE, movies);
  scheduleGithubMoviesSync(commitMessage);
  scheduleRemoteCatalogSync();
}

function getUserState() {
  return readJsonSafe(STATE_FILE, { watchlist: [], likes: [], history: {} });
}

function saveUserState(state) {
  writeJsonSafe(STATE_FILE, state);
}

function getMovieRequests() {
  return readJsonSafe(REQUESTS_FILE, []);
}

function saveMovieRequests(list) {
  const trimmed = list.slice(0, 100);
  writeJsonSafe(REQUESTS_FILE, trimmed);
  if (githubSyncState.enabled) {
    githubSyncState.queue = githubSyncState.queue.then(async () => {
      try {
        await githubUpsertFile(
          'data/requests.json',
          Buffer.from(JSON.stringify(trimmed, null, 2), 'utf8'),
          'Update visitor movie requests'
        );
      } catch (err) {
        console.error('[GitHub Requests Sync Error]', err.message);
      }
    });
  }
}

const DEFAULT_VIP_SETTINGS = {
  priceMonthly: '$2 / 8,000៛ (១ ខែ)',
  priceQuarterly: '$5 / 20,000៛ (៣ ខែ)',
  priceYearly: '$15 / 60,000៛ (១ ឆ្នាំ)',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597156335354',
  telegramUrl: '',
  phone: '',
  qrImageUrl: '',
  paymentNoteKh: 'ទាក់ទងទិញកូដ VIP តាម Facebook Page ឬស្កេន QR ខាងក្រោម រួចបញ្ចូលកូដ VIP ដើម្បីមើលគ្រប់ភាគរហូតដល់ចប់ភ្លាមៗ!',
};

function getVipData() {
  const raw = readJsonSafe(VIP_FILE, null);
  return {
    freeEpisodes: Number.isFinite(Number(raw?.freeEpisodes)) ? Math.max(0, Number(raw.freeEpisodes)) : 2,
    settings: { ...DEFAULT_VIP_SETTINGS, ...(raw?.settings || {}) },
    codes: Array.isArray(raw?.codes) ? raw.codes : [],
  };
}

function saveVipData(data, commitMsg = 'Update VIP codes & settings') {
  writeJsonSafe(VIP_FILE, data);
  if (githubSyncState.enabled) {
    githubSyncState.queue = githubSyncState.queue.then(async () => {
      try {
        await githubUpsertFile(
          'data/vip-data.json',
          Buffer.from(JSON.stringify(data, null, 2), 'utf8'),
          commitMsg
        );
      } catch (err) {
        console.error('[GitHub VIP Sync Error]', err.message);
      }
    });
  }
}

function generateVipCodeString() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const part = (n) =>
    Array.from(crypto.randomBytes(n))
      .map((b) => chars[b % chars.length])
      .join('');
  return `KINO-${part(4)}-${part(4)}`;
}

function createVipToken(code, expMs) {
  const payload = `vip.${code}.${expMs}`;
  const sig = crypto.createHmac('sha256', VIP_SECRET).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function getVipSession(req) {
  const vipData = getVipData();
  const admin = isAdminRequest(req);
  if (admin) {
    return {
      active: true,
      isOwner: true,
      code: 'OWNER',
      label: 'Owner Unlimited',
      expiresAt: 0,
      freeEpisodes: vipData.freeEpisodes,
      settings: vipData.settings,
    };
  }
  try {
    const cookies = parseCookies(req);
    const token = cookies[VIP_COOKIE_NAME];
    if (token) {
      const parts = token.split('.');
      if (parts.length === 4 && parts[0] === 'vip') {
        const code = parts[1];
        const expMs = Number(parts[2]);
        const payload = `${parts[0]}.${parts[1]}.${parts[2]}`;
        const expected = crypto.createHmac('sha256', VIP_SECRET).update(payload).digest('hex');
        const a = Buffer.from(parts[3], 'utf8');
        const b = Buffer.from(expected, 'utf8');
        if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
          const rec = vipData.codes.find((c) => c.code === code && !c.revoked);
          if (rec) {
            const effectiveExp = rec.expiresAt ? new Date(rec.expiresAt).getTime() : expMs;
            if (!effectiveExp || Date.now() < effectiveExp) {
              return {
                active: true,
                isOwner: false,
                code: rec.code,
                label: rec.label || 'VIP Member',
                expiresAt: effectiveExp || 0,
                freeEpisodes: vipData.freeEpisodes,
                settings: vipData.settings,
              };
            }
          }
        }
      }
    }
  } catch {
    // ignore invalid vip cookie
  }
  return {
    active: false,
    isOwner: false,
    code: '',
    label: '',
    expiresAt: 0,
    freeEpisodes: vipData.freeEpisodes,
    settings: vipData.settings,
  };
}

function maskMoviesForAccess(movies, hasFullAccess, freeEpisodes = 2) {
  if (hasFullAccess) return movies;
  return movies.map((m) => {
    if (!Array.isArray(m.episodes) || m.episodes.length <= freeEpisodes) return m;
    return {
      ...m,
      episodes: m.episodes.map((ep, idx) => {
        if (idx < freeEpisodes) return { ...ep, locked: false };
        return {
          number: ep.number || idx + 1,
          titleKh: ep.titleKh || `ភាគទី ${ep.number || idx + 1}`,
          title: ep.title || `Episode ${ep.number || idx + 1}`,
          duration: ep.duration || '30m',
          isFinale: Boolean(ep.isFinale),
          locked: true,
          videoUrl: '',
          backupUrl: '',
          embedUrl: '',
          subtitles: [],
        };
      }),
    };
  });
}

const server = http.createServer(async (req, res) => {
  try {
    res._acceptsGzip = String(req.headers['accept-encoding'] || '').includes('gzip');
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    let pathname = '/';
    try {
      pathname = decodeURIComponent(parsedUrl.pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }

    // Security & CORS headers
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-File-Name, Range');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    // --- AUTH ROUTES (Owner Only) ---
    if (pathname === '/api/auth/status' && req.method === 'GET') {
      sendJson(res, 200, { isAdmin: isAdminRequest(req) });
      return;
    }

    if (pathname === '/api/auth/login' && req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
      const now = Date.now();
      const rec = loginAttempts.get(ip) || { count: 0, resetAt: now + 5 * 60 * 1000 };
      if (now > rec.resetAt) {
        rec.count = 0;
        rec.resetAt = now + 5 * 60 * 1000;
      }
      if (rec.count >= 10) {
        sendJson(res, 429, { error: 'Too many login attempts. Please wait 5 minutes.' });
        return;
      }

      const body = await readJsonBody(req);
      if (!safeComparePassword(body.password, ADMIN_PASSWORD)) {
        rec.count += 1;
        loginAttempts.set(ip, rec);
        sendJson(res, 401, { error: 'លេខសម្ងាត់មិនត្រឹមត្រូវទេ (Invalid owner password)' });
        return;
      }

      loginAttempts.delete(ip);
      const token = createAdminToken();
      const isHttps = String(req.headers['x-forwarded-proto'] || '').includes('https');
      const cookieFlags = [
        `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        'Max-Age=2592000',
        isHttps ? 'Secure' : '',
      ]
        .filter(Boolean)
        .join('; ');

      res.setHeader('Set-Cookie', cookieFlags);
      sendJson(res, 200, { ok: true, isAdmin: true });
      return;
    }

    if (pathname === '/api/auth/logout' && req.method === 'POST') {
      res.setHeader('Set-Cookie', `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
      sendJson(res, 200, { ok: true, isAdmin: false });
      return;
    }

    // --- VIP ROUTES (Free EP 1-2, VIP EP 3+ Unlock!) ---
    if (pathname === '/api/vip/activate' && req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
      const now = Date.now();
      const recLimit = loginAttempts.get(`vip:${ip}`) || { count: 0, resetAt: now + 5 * 60 * 1000 };
      if (now > recLimit.resetAt) {
        recLimit.count = 0;
        recLimit.resetAt = now + 5 * 60 * 1000;
      }
      if (recLimit.count >= 15) {
        sendJson(res, 429, { error: 'សាកល្បងច្រើនដងពេក សូមរង់ចាំ ៥ នាទី។' });
        return;
      }

      const body = await readJsonBody(req);
      const rawCode = String(body.code || '').trim().toUpperCase();
      if (!rawCode) {
        sendJson(res, 400, { error: 'សូមបញ្ចូលកូដ VIP របស់អ្នក!' });
        return;
      }

      const vipData = getVipData();
      const match = vipData.codes.find((c) => c.code === rawCode && !c.revoked);
      if (!match) {
        recLimit.count += 1;
        loginAttempts.set(`vip:${ip}`, recLimit);
        sendJson(res, 404, { error: 'កូដ VIP មិនត្រឹមត្រូវ ឬត្រូវបានដកហូត! សូមពិនិត្យម្តងទៀត ឬទាក់ទងទិញ VIP។' });
        return;
      }

      if (match.expiresAt && Date.now() > new Date(match.expiresAt).getTime()) {
        sendJson(res, 403, { error: 'កូដ VIP នេះបានផុតកំណត់ហើយ! សូមបន្តកញ្ចប់ VIP ថ្មី។' });
        return;
      }

      // First activation sets expiry clock based on durationDays (0 = lifetime)
      if (!match.activatedAt) {
        match.activatedAt = new Date().toISOString();
        const days = Number(match.durationDays) || 0;
        if (days > 0) {
          match.expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
        }
      }
      match.usedCount = (match.usedCount || 0) + 1;
      match.lastUsedAt = new Date().toISOString();
      saveVipData(vipData, `Activate VIP code ${match.code}`);

      const expMs = match.expiresAt ? new Date(match.expiresAt).getTime() : 0;
      const maxAgeSec = expMs ? Math.max(60, Math.floor((expMs - Date.now()) / 1000)) : 31536000;
      const token = createVipToken(match.code, expMs);
      const isHttps = String(req.headers['x-forwarded-proto'] || '').includes('https');
      const cookieFlags = [
        `${VIP_COOKIE_NAME}=${encodeURIComponent(token)}`,
        'Path=/',
        'HttpOnly',
        'SameSite=Lax',
        `Max-Age=${maxAgeSec}`,
        isHttps ? 'Secure' : '',
      ]
        .filter(Boolean)
        .join('; ');

      res.setHeader('Set-Cookie', cookieFlags);
      sendJson(res, 200, {
        ok: true,
        vip: {
          active: true,
          isOwner: false,
          code: match.code,
          label: match.label || 'VIP Member',
          expiresAt: expMs,
          freeEpisodes: vipData.freeEpisodes,
          settings: vipData.settings,
        },
      });
      return;
    }

    if (pathname === '/api/vip/logout' && req.method === 'POST') {
      res.setHeader('Set-Cookie', `${VIP_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (pathname === '/api/vip/admin' && req.method === 'GET') {
      if (!requireAdmin(req, res)) return;
      sendJson(res, 200, getVipData());
      return;
    }

    if (pathname === '/api/vip/codes' && req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody(req);
      const vipData = getVipData();
      let code = String(body.code || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24);
      if (!code) {
        code = generateVipCodeString();
        while (vipData.codes.some((c) => c.code === code)) {
          code = generateVipCodeString();
        }
      } else if (vipData.codes.some((c) => c.code === code)) {
        sendJson(res, 409, { error: 'កូដ VIP នេះមានរួចហើយ!' });
        return;
      }
      const durationDays = Math.max(0, Number(body.durationDays ?? 30) || 0);
      const item = {
        code,
        label: String(body.label || 'VIP Member').trim().slice(0, 60) || 'VIP Member',
        durationDays,
        createdAt: new Date().toISOString(),
        activatedAt: null,
        expiresAt: null,
        usedCount: 0,
        revoked: false,
      };
      vipData.codes.unshift(item);
      saveVipData(vipData, `Create VIP code ${code}`);
      sendJson(res, 201, { item, vipData });
      return;
    }

    const vipDelMatch = /^\/api\/vip\/codes\/([^/]+)$/.exec(pathname);
    if (vipDelMatch && req.method === 'DELETE') {
      if (!requireAdmin(req, res)) return;
      const targetCode = decodeURIComponent(vipDelMatch[1]).toUpperCase();
      const vipData = getVipData();
      vipData.codes = vipData.codes.filter((c) => c.code !== targetCode);
      saveVipData(vipData, `Delete VIP code ${targetCode}`);
      sendJson(res, 200, { ok: true, vipData });
      return;
    }

    if (pathname === '/api/vip/settings' && req.method === 'PUT') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody(req);
      const vipData = getVipData();
      if (body.freeEpisodes !== undefined) {
        const parsedFree = Number(body.freeEpisodes);
        vipData.freeEpisodes = Number.isFinite(parsedFree) ? Math.max(0, Math.min(20, Math.floor(parsedFree))) : 2;
      }
      vipData.settings = {
        ...vipData.settings,
        ...(body.priceMonthly !== undefined ? { priceMonthly: String(body.priceMonthly).trim() } : {}),
        ...(body.priceQuarterly !== undefined ? { priceQuarterly: String(body.priceQuarterly).trim() } : {}),
        ...(body.priceYearly !== undefined ? { priceYearly: String(body.priceYearly).trim() } : {}),
        ...(body.facebookUrl !== undefined ? { facebookUrl: String(body.facebookUrl).trim() } : {}),
        ...(body.telegramUrl !== undefined ? { telegramUrl: String(body.telegramUrl).trim() } : {}),
        ...(body.phone !== undefined ? { phone: String(body.phone).trim() } : {}),
        ...(body.qrImageUrl !== undefined ? { qrImageUrl: String(body.qrImageUrl).trim() } : {}),
        ...(body.paymentNoteKh !== undefined ? { paymentNoteKh: String(body.paymentNoteKh).trim() } : {}),
      };
      saveVipData(vipData, 'Update VIP pricing & payment settings');
      sendJson(res, 200, { ok: true, vipData });
      return;
    }

    // --- API ROUTES ---
    if (pathname === '/api/health' && req.method === 'GET') {
      let videoOriginHost = '';
      if (runtimeVideoOrigin) {
        try {
          videoOriginHost = new URL(runtimeVideoOrigin).host;
        } catch {
          videoOriginHost = '';
        }
      }
      sendJson(res, 200, {
        ok: true,
        videoOriginActive: Boolean(runtimeVideoOrigin),
        videoOriginHost,
        time: new Date().toISOString(),
      });
      return;
    }

    if (pathname === '/api/admin/video-origin' && req.method === 'GET') {
      if (!requireAdminOrHeader(req, res)) return;
      sendJson(res, 200, { ok: true, videoOrigin: runtimeVideoOrigin });
      return;
    }

    if (pathname === '/api/admin/video-origin' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const authed = isAdminRequest(req) || (body.password && safeComparePassword(body.password, ADMIN_PASSWORD));
      if (!authed) {
        sendJson(res, 401, { error: 'Owner authentication required' });
        return;
      }
      const nextOrigin = String(body.videoOrigin || '').trim().replace(/\/+$/, '');
      if (nextOrigin && !/^https?:\/\//i.test(nextOrigin)) {
        sendJson(res, 400, { error: 'Invalid videoOrigin URL' });
        return;
      }
      runtimeVideoOrigin = nextOrigin;
      if (githubSyncState.enabled) {
        githubSyncState.queue = githubSyncState.queue.then(async () => {
          try {
            const payload = JSON.stringify({ videoOrigin: runtimeVideoOrigin, updatedAt: new Date().toISOString() }, null, 2);
            await githubUpsertFile('data/video-origin.json', Buffer.from(payload, 'utf8'), 'Update Drive E: video tunnel origin');
          } catch (err) {
            console.error('[GitHub VideoOrigin Sync Error]', err.message);
          }
        });
      }
      sendJson(res, 200, { ok: true, videoOrigin: runtimeVideoOrigin });
      return;
    }

    if (pathname === '/api/admin/sync-catalog' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const authed = isAdminRequest(req) || (body.password && safeComparePassword(body.password, ADMIN_PASSWORD));
      if (!authed) {
        sendJson(res, 401, { error: 'Owner authentication required' });
        return;
      }
      if (!Array.isArray(body.movies)) {
        sendJson(res, 400, { error: 'movies array is required' });
        return;
      }
      writeJsonSafe(MOVIES_FILE, body.movies);
      scheduleGithubMoviesSync(`Auto-sync ${body.movies.length} movies from Local PC`);
      sendJson(res, 200, { ok: true, count: body.movies.length });
      return;
    }

    if (pathname === '/api/admin/sync-poster' && req.method === 'POST') {
      const raw = await readRequestBody(req, 12 * 1024 * 1024);
      let body = {};
      try {
        body = JSON.parse(raw || '{}');
      } catch {
        sendJson(res, 400, { error: 'Invalid JSON' });
        return;
      }
      const authed = isAdminRequest(req) || (body.password && safeComparePassword(body.password, ADMIN_PASSWORD));
      if (!authed) {
        sendJson(res, 401, { error: 'Owner authentication required' });
        return;
      }
      const filename = path.basename(String(body.filename || ''));
      const ext = path.extname(filename).toLowerCase();
      if (!filename || !IMAGE_EXTS.has(ext) || !body.dataBase64) {
        sendJson(res, 400, { error: 'Valid poster filename and dataBase64 are required' });
        return;
      }
      const buf = Buffer.from(String(body.dataBase64), 'base64');
      const targetPath = path.join(POSTERS_DIR, filename);
      fs.writeFileSync(targetPath, buf);
      if (githubSyncState.enabled) {
        githubSyncState.queue = githubSyncState.queue.then(async () => {
          try {
            await githubUpsertFile(`public/assets/posters/${filename}`, buf, `Sync poster ${filename} from Local PC`);
          } catch (err) {
            console.error('[GitHub Poster Sync Error]', err.message);
          }
        });
      }
      sendJson(res, 200, { ok: true, url: `/assets/posters/${encodeURIComponent(filename)}` });
      return;
    }

    if (pathname === '/api/local-videos' && req.method === 'GET') {
      if (!requireAdmin(req, res)) return;
      sendJson(res, 200, { videos: getLocalVideos(), folders: getLocalFolders() });
      return;
    }

    if (pathname === '/api/movies' && req.method === 'GET') {
      const admin = isAdminRequest(req);
      const vip = getVipSession(req);
      const movies = maskMoviesForAccess(getMovies(), admin || vip.active, vip.freeEpisodes);
      sendJson(res, 200, {
        movies,
        isAdmin: admin,
        vip,
        localVideos: admin ? getLocalVideos() : [],
        localFolders: admin ? getLocalFolders() : [],
        runtime: {
          isCloudEphemeral: IS_CLOUD_EPHEMERAL,
          githubSyncEnabled: githubSyncState.enabled,
          r2StorageEnabled: R2_ENABLED,
          ...(admin
            ? {
                lastSyncAt: githubSyncState.lastSyncAt,
                lastSyncError: githubSyncState.lastError,
              }
            : {}),
        },
      });
      return;
    }

    // Instant import of a whole series folder sitting inside e:\server\videos\<folderName>
    if (pathname === '/api/import-folder' && req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody(req);
      const folderName = String(body.folderName || '').trim();
      if (!folderName) {
        sendJson(res, 400, { error: 'folderName is required' });
        return;
      }
      const folders = getLocalFolders();
      const target = folders.find((f) => f.folderName === folderName);
      if (!target) {
        sendJson(res, 404, { error: 'Folder with videos not found in videos directory' });
        return;
      }

      const markFinale = body.markFinale !== false;
      const episodes = target.episodes.map((ep, idx) => {
        const isLast = idx === target.episodes.length - 1;
        const epNum = idx + 1;
        const epFinale = markFinale && isLast;
        return {
          number: epNum,
          titleKh: epFinale ? `ភាគទី ${epNum} (ភាគបញ្ចប់)` : `ភាគទី ${epNum}`,
          title: epFinale ? `Episode ${epNum} (Finale)` : `Episode ${epNum}`,
          duration: '45m',
          videoUrl: ep.url,
          backupUrl: '',
          embedUrl: '',
          isFinale: epFinale,
          createdAt: new Date().toISOString(),
        };
      });

      const movies = getMovies();
      const id = `custom-${crypto.randomBytes(4).toString('hex')}`;
      const cleanTitle = String(body.titleKh || folderName.replace(/[-_]+/g, ' ')).trim();
      const poster = String(body.poster || target.posterUrl || '/assets/posters/angkor-shadow.jpg').trim();
      const completed = episodes.some((e) => e.isFinale);

      const newMovie = {
        id,
        titleKh: cleanTitle,
        titleEn: String(body.titleEn || cleanTitle).trim(),
        type: 'series',
        year: Number(body.year) || new Date().getFullYear(),
        rating: 9.0,
        duration: `${episodes.length} ភាគ${completed ? ' (ចប់)' : ''}`,
        quality: String(body.quality || 'FHD 1080p').trim(),
        language: 'និយាយខ្មែរ / Sub ខ្មែរ',
        genres: ['រឿងភាគ', 'មនោសញ្ចេតនា'],
        director: 'KinoKH Library',
        cast: [],
        synopsisKh: `រឿងភាគពេញសាច់រឿងមាន ${episodes.length} ភាគ (នាំចូលពីថត ${folderName})។`,
        synopsisEn: `Complete ${episodes.length}-episode series imported from folder "${folderName}".`,
        poster,
        backdrop: poster,
        videoUrl: episodes[0]?.videoUrl || '',
        embedUrl: '',
        backupUrl: '',
        subtitles: [],
        episodes,
        completed,
        featured: true,
        trendingRank: null,
        views: 1,
        likes: 1,
        custom: true,
        createdAt: new Date().toISOString(),
        comments: [],
      };

      movies.unshift(newMovie);
      saveMovies(movies);
      sendJson(res, 201, { movie: newMovie });
      return;
    }

    if (pathname === '/api/movies' && req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody(req);
      if (!body.title && !body.titleKh) {
        sendJson(res, 400, { error: 'Movie title is required' });
        return;
      }

      const movies = getMovies();
      const id = body.id || `custom-${crypto.randomBytes(4).toString('hex')}`;
      const genres = Array.isArray(body.genres)
        ? body.genres
        : String(body.genres || 'សកម្មភាព')
            .split(',')
            .map((g) => g.trim())
            .filter(Boolean);

      const type = ['series', 'anime', 'khmer-classic'].includes(body.type) ? body.type : 'movie';
      const videoUrl = String(body.videoUrl || '').trim();
      const embedUrl = String(body.embedUrl || '').trim();
      const backupUrl = String(body.backupUrl || '').trim();
      const isMultiEpisode = type === 'series' || type === 'anime' || Boolean(body.isSeries || body.firstEpisodeTitle);
      const isFinale = Boolean(body.isFinale);

      let episodes = Array.isArray(body.episodes) ? body.episodes : [];
      if (isMultiEpisode && episodes.length === 0 && (videoUrl || embedUrl)) {
        const ep1TitleKh = String(body.firstEpisodeTitle || '').trim() || (isFinale ? 'ភាគទី ១ (ចប់)' : 'ភាគទី ១');
        const ep1TitleEn = String(body.firstEpisodeTitleEn || '').trim() || (isFinale ? 'Episode 1 (Finale)' : 'Episode 1');
        episodes = [
          {
            number: 1,
            titleKh: ep1TitleKh,
            title: ep1TitleEn,
            duration: String(body.duration || '45m').trim(),
            videoUrl,
            backupUrl,
            embedUrl,
            isFinale,
            createdAt: new Date().toISOString(),
          },
        ];
      }

      const computedDuration = episodes.length
        ? `${episodes.length} ភាគ${episodes.some((e) => e.isFinale) ? ' (ចប់)' : ''}`
        : String(body.duration || '1h 55m').trim();

      const primaryVideoUrl = videoUrl || episodes[0]?.videoUrl || '';
      const primaryEmbedUrl = embedUrl || episodes[0]?.embedUrl || '';

      const newMovie = {
        id,
        titleKh: String(body.titleKh || body.title).trim(),
        titleEn: String(body.title || body.titleKh).trim(),
        type,
        year: Number(body.year) || new Date().getFullYear(),
        rating: Number(body.rating) || 8.5,
        duration: computedDuration,
        quality: String(body.quality || 'FHD 1080p').trim(),
        language: String(body.language || 'និយាយខ្មែរ / Sub ខ្មែរ').trim(),
        genres: genres.length ? genres : ['សកម្មភាព'],
        director: String(body.director || 'KinoKH Studio').trim(),
        cast: Array.isArray(body.cast)
          ? body.cast
          : String(body.cast || 'តារាសម្ដែងល្បីៗ')
              .split(',')
              .map((c) => c.trim())
              .filter(Boolean),
        synopsisKh: String(body.synopsisKh || 'ភាពយន្តដ៏ជក់ចិត្ត និងគុណភាពច្បាស់កម្រិតខ្ពស់សម្រាប់ទស្សនាពេញអេក្រង់។').trim(),
        synopsisEn: String(body.synopsisEn || body.synopsisKh || 'A captivating cinema experience in high definition.').trim(),
        poster: String(body.poster || '/assets/posters/angkor-shadow.jpg').trim(),
        backdrop: String(body.backdrop || body.poster || '/assets/posters/angkor-shadow.jpg').trim(),
        videoUrl: primaryVideoUrl,
        embedUrl: primaryEmbedUrl,
        backupUrl,
        subtitles: Array.isArray(body.subtitles) ? body.subtitles : [],
        episodes,
        completed: episodes.some((e) => e.isFinale),
        featured: body.featured !== undefined ? Boolean(body.featured) : true,
        trendingRank: null,
        views: 1,
        likes: 1,
        custom: true,
        createdAt: new Date().toISOString(),
        comments: [],
      };

      movies.unshift(newMovie);
      saveMovies(movies);
      sendJson(res, 201, { movie: newMovie });
      return;
    }

    // Episode routes: POST /api/movies/:id/episodes | DELETE /api/movies/:id/episodes/:epIndex
    const episodeMatch = /^\/api\/movies\/([^/]+)\/episodes(?:\/(\d+))?$/.exec(pathname);
    if (episodeMatch) {
      const movieId = episodeMatch[1];
      const epIndexStr = episodeMatch[2];
      const movies = getMovies();
      const idx = movies.findIndex((m) => m.id === movieId);

      if (idx === -1) {
        sendJson(res, 404, { error: 'Movie not found' });
        return;
      }

      const movie = movies[idx];
      if (!Array.isArray(movie.episodes)) movie.episodes = [];

      if (req.method === 'POST' && epIndexStr === undefined) {
        if (!requireAdmin(req, res)) return;
        const body = await readJsonBody(req);
        const videoUrl = String(body.videoUrl || '').trim();
        const embedUrl = String(body.embedUrl || '').trim();
        const backupUrl = String(body.backupUrl || '').trim();

        if (!videoUrl && !embedUrl) {
          sendJson(res, 400, { error: 'Episode video file or URL is required' });
          return;
        }

        // Preserve existing single-video movie as Episode 1 before appending Episode 2+
        if (movie.episodes.length === 0 && (movie.videoUrl || movie.embedUrl)) {
          movie.episodes.push({
            number: 1,
            titleKh: 'ភាគទី ១',
            title: 'Episode 1',
            duration: movie.duration || '45m',
            videoUrl: movie.videoUrl || '',
            backupUrl: movie.backupUrl || '',
            embedUrl: movie.embedUrl || '',
            isFinale: false,
          });
        }

        const nextNum = Number(body.number) || movie.episodes.length + 1;
        const isFinale = Boolean(body.isFinale);
        const defaultKh = isFinale ? `ភាគទី ${nextNum} (ភាគបញ្ចប់)` : `ភាគទី ${nextNum}`;
        const defaultEn = isFinale ? `Ep ${nextNum}: Finale` : `Episode ${nextNum}`;

        const newEp = {
          number: nextNum,
          titleKh: String(body.titleKh || '').trim() || defaultKh,
          title: String(body.title || '').trim() || defaultEn,
          duration: String(body.duration || '45m').trim(),
          videoUrl,
          backupUrl,
          embedUrl,
          isFinale,
          createdAt: new Date().toISOString(),
        };

        movie.episodes.push(newEp);
        movie.episodes.sort((a, b) => (a.number || 0) - (b.number || 0));

        // Ensure primary videoUrl is populated if movie started empty
        if (!movie.videoUrl && !movie.embedUrl) {
          movie.videoUrl = videoUrl;
          movie.embedUrl = embedUrl;
        }
        if (movie.type === 'movie') {
          movie.type = 'series';
        }
        movie.completed = movie.episodes.some((e) => e.isFinale);
        movie.duration = `${movie.episodes.length} ភាគ${movie.completed ? ' (ចប់)' : ''}`;

        movies[idx] = movie;
        saveMovies(movies);
        sendJson(res, 201, { movie, episode: newEp });
        return;
      }

      if (req.method === 'DELETE' && epIndexStr !== undefined) {
        if (!requireAdmin(req, res)) return;
        const epIdx = Number(epIndexStr);
        if (Number.isNaN(epIdx) || epIdx < 0 || epIdx >= movie.episodes.length) {
          sendJson(res, 404, { error: 'Episode not found' });
          return;
        }
        movie.episodes.splice(epIdx, 1);
        movie.completed = movie.episodes.some((e) => e.isFinale);
        if (movie.episodes.length > 0) {
          movie.duration = `${movie.episodes.length} ភាគ${movie.completed ? ' (ចប់)' : ''}`;
        }
        movies[idx] = movie;
        saveMovies(movies);
        sendJson(res, 200, { movie });
        return;
      }
    }

    // Single movie routes: /api/movies/:id(/action)
    const movieMatch = /^\/api\/movies\/([^/]+)(?:\/(like|view|comments))?$/.exec(pathname);
    if (movieMatch) {
      const movieId = movieMatch[1];
      const action = movieMatch[2];
      const movies = getMovies();
      const idx = movies.findIndex((m) => m.id === movieId);

      if (idx === -1) {
        sendJson(res, 404, { error: 'Movie not found' });
        return;
      }

      if (!action && req.method === 'GET') {
        const vip = getVipSession(req);
        const [masked] = maskMoviesForAccess([movies[idx]], isAdminRequest(req) || vip.active, vip.freeEpisodes);
        sendJson(res, 200, { movie: masked, vip });
        return;
      }

      if (!action && req.method === 'PUT') {
        if (!requireAdmin(req, res)) return;
        const body = await readJsonBody(req);
        const existing = movies[idx];
        const parsedGenres =
          body.genres !== undefined
            ? Array.isArray(body.genres)
              ? body.genres
              : String(body.genres)
                  .split(',')
                  .map((g) => g.trim())
                  .filter(Boolean)
            : existing.genres;
        const parsedCast =
          body.cast !== undefined
            ? Array.isArray(body.cast)
              ? body.cast
              : String(body.cast)
                  .split(',')
                  .map((c) => c.trim())
                  .filter(Boolean)
            : existing.cast;
        const nextPoster = body.poster !== undefined && String(body.poster).trim() ? String(body.poster).trim() : existing.poster;
        const nextEpisodes = Array.isArray(body.episodes) ? body.episodes : existing.episodes || [];
        const nextVideoUrl =
          body.videoUrl !== undefined
            ? String(body.videoUrl).trim()
            : Array.isArray(body.episodes) && body.episodes.length > 0
              ? String(body.episodes[0]?.videoUrl || '').trim()
              : existing.videoUrl;
        const nextEmbedUrl =
          body.embedUrl !== undefined
            ? String(body.embedUrl).trim()
            : Array.isArray(body.episodes) && body.episodes.length > 0
              ? String(body.episodes[0]?.embedUrl || '').trim()
              : existing.embedUrl;
        const nextCompleted =
          body.completed !== undefined
            ? Boolean(body.completed)
            : Array.isArray(body.episodes) && body.episodes.length > 0
              ? body.episodes.some((e) => e.isFinale)
              : existing.completed;
        let nextDuration =
          body.duration !== undefined && String(body.duration).trim() ? String(body.duration).trim() : existing.duration;
        if (Array.isArray(body.episodes) && body.episodes.length > 0) {
          nextDuration = `${body.episodes.length} ភាគ${nextCompleted ? ' (ចប់)' : ''}`;
        }
        const updated = {
          ...existing,
          titleKh: body.titleKh !== undefined && String(body.titleKh).trim() ? String(body.titleKh).trim() : existing.titleKh,
          titleEn: body.titleEn !== undefined ? String(body.titleEn).trim() || existing.titleKh : existing.titleEn,
          type: body.type !== undefined && ['movie', 'series', 'anime', 'khmer-classic'].includes(body.type) ? body.type : existing.type,
          year: body.year !== undefined ? Number(body.year) || existing.year : existing.year,
          rating: body.rating !== undefined ? Math.min(10, Math.max(1, Number(body.rating) || existing.rating)) : existing.rating,
          quality: body.quality !== undefined && String(body.quality).trim() ? String(body.quality).trim() : existing.quality,
          duration: nextDuration,
          language: body.language !== undefined && String(body.language).trim() ? String(body.language).trim() : existing.language,
          director: body.director !== undefined ? String(body.director).trim() : existing.director,
          genres: parsedGenres.length ? parsedGenres : existing.genres,
          cast: parsedCast,
          synopsisKh: body.synopsisKh !== undefined ? String(body.synopsisKh).trim() : existing.synopsisKh,
          synopsisEn: body.synopsisEn !== undefined ? String(body.synopsisEn).trim() : existing.synopsisEn,
          poster: nextPoster,
          backdrop: body.backdrop !== undefined && String(body.backdrop).trim() ? String(body.backdrop).trim() : nextPoster,
          videoUrl: nextVideoUrl,
          embedUrl: nextEmbedUrl,
          backupUrl: body.backupUrl !== undefined ? String(body.backupUrl).trim() : existing.backupUrl,
          episodes: nextEpisodes,
          featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
          completed: nextCompleted,
        };
        movies[idx] = updated;
        saveMovies(movies, `Update movie ${updated.id}`);
        sendJson(res, 200, { movie: updated });
        return;
      }

      if (!action && req.method === 'DELETE') {
        if (!requireAdmin(req, res)) return;
        const [removed] = movies.splice(idx, 1);
        saveMovies(movies);
        sendJson(res, 200, { deleted: removed.id });
        return;
      }

      if (action === 'view' && req.method === 'POST') {
        movies[idx].views = (movies[idx].views || 0) + 1;
        writeJsonSafe(MOVIES_FILE, movies);
        sendJson(res, 200, { views: movies[idx].views });
        return;
      }

      if (action === 'like' && req.method === 'POST') {
        const { liked } = await readJsonBody(req);
        movies[idx].likes = Math.max(0, (movies[idx].likes || 0) + (liked ? 1 : -1));
        saveMovies(movies);
        sendJson(res, 200, { likes: movies[idx].likes });
        return;
      }

      if (action === 'comments' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const text = String(body.text || '').trim();
        if (!text) {
          sendJson(res, 400, { error: 'Comment text is required' });
          return;
        }
        const comment = {
          id: `c-${Date.now().toString(36)}`,
          author: String(body.author || 'អ្នកទស្សនា').trim().slice(0, 40),
          rating: Math.min(5, Math.max(1, Number(body.rating) || 5)),
          text: text.slice(0, 500),
          createdAt: new Date().toISOString(),
        };
        if (!Array.isArray(movies[idx].comments)) movies[idx].comments = [];
        movies[idx].comments.unshift(comment);
        saveMovies(movies);
        sendJson(res, 201, { comment, comments: movies[idx].comments });
        return;
      }
    }

    // Movie Requests (Visitors can request movies; Owner can mark done / delete)
    if (pathname === '/api/requests' && req.method === 'GET') {
      sendJson(res, 200, { requests: getMovieRequests() });
      return;
    }

    if (pathname === '/api/requests' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const title = String(body.title || '').trim().slice(0, 120);
      if (!title) {
        sendJson(res, 400, { error: 'សូមបញ្ចូលឈ្មោះរឿងដែលចង់ស្នើសុំ!' });
        return;
      }
      const list = getMovieRequests();
      const item = {
        id: `req-${Date.now().toString(36)}`,
        title,
        note: String(body.note || '').trim().slice(0, 240),
        author: String(body.author || 'អ្នកទស្សនា').trim().slice(0, 40) || 'អ្នកទស្សនា',
        createdAt: new Date().toISOString(),
      };
      list.unshift(item);
      saveMovieRequests(list);
      sendJson(res, 201, { request: item, requests: list.slice(0, 100) });
      return;
    }

    const reqDelMatch = /^\/api\/requests\/([^/]+)$/.exec(pathname);
    if (reqDelMatch && req.method === 'DELETE') {
      if (!requireAdmin(req, res)) return;
      const targetId = reqDelMatch[1];
      const next = getMovieRequests().filter((r) => r.id !== targetId);
      saveMovieRequests(next);
      sendJson(res, 200, { ok: true, requests: next });
      return;
    }

    // User state (watchlist + watch history + likes)
    if (pathname === '/api/state' && req.method === 'GET') {
      sendJson(res, 200, getUserState());
      return;
    }

    if (pathname === '/api/state' && req.method === 'POST') {
      const body = await readJsonBody(req);
      const current = getUserState();
      const updated = {
        watchlist: Array.isArray(body.watchlist) ? body.watchlist : current.watchlist,
        likes: Array.isArray(body.likes) ? body.likes : current.likes,
        history: body.history && typeof body.history === 'object' ? body.history : current.history,
      };
      saveUserState(updated);
      sendJson(res, 200, updated);
      return;
    }

    // Raw binary video upload -> Cloudflare R2 OR forward to Server PC OR local videos\
    if (pathname === '/api/upload/video' && req.method === 'POST') {
      if (!requireAdminOrHeader(req, res)) return;
      const rawName = decodeURIComponent(req.headers['x-file-name'] || 'movie.mp4');
      const ext = path.extname(rawName).toLowerCase();
      if (!VIDEO_EXTS.has(ext)) {
        sendJson(res, 400, { error: 'Unsupported video format. Use MP4, WebM, MKV, MOV, or M4V.' });
        return;
      }
      const safeName = sanitizeFilename(rawName, '.mp4');

      if (R2_ENABLED) {
        try {
          const contentType = MIME_TYPES[ext] || 'video/mp4';
          const { url } = await streamUploadToR2(req, `videos/${safeName}`, contentType);
          sendJson(res, 201, { filename: safeName, url, storage: 'r2' });
        } catch (err) {
          console.error('[R2 Video Upload Error]', err.message);
          sendJson(res, 502, { error: err.message });
        }
        return;
      }

      // Forward video uploads from Render directly to the connected Server PC!
      if (IS_CLOUD_EPHEMERAL && runtimeVideoOrigin) {
        try {
          const targetUrl = new URL('/api/upload/video', runtimeVideoOrigin);
          const client = targetUrl.protocol === 'https:' ? https : http;
          const headers = {
            'x-admin-password': ADMIN_PASSWORD,
            'x-file-name': encodeURIComponent(rawName),
            'content-type': req.headers['content-type'] || 'application/octet-stream',
          };
          if (req.headers['content-length']) {
            headers['content-length'] = req.headers['content-length'];
          }
          const proxyReq = client.request(
            {
              protocol: targetUrl.protocol,
              hostname: targetUrl.hostname,
              port: targetUrl.port || (targetUrl.protocol === 'https:' ? 443 : 80),
              method: 'POST',
              path: targetUrl.pathname,
              headers,
            },
            (proxyRes) => {
              const chunks = [];
              proxyRes.on('data', (c) => chunks.push(c));
              proxyRes.on('end', () => {
                const bodyText = Buffer.concat(chunks).toString('utf8');
                res.writeHead(proxyRes.statusCode || 502, {
                  'Content-Type': proxyRes.headers['content-type'] || 'application/json; charset=utf-8',
                  'Cache-Control': 'no-cache',
                });
                res.end(bodyText);
              });
            }
          );
          proxyReq.on('error', (err) => {
            if (!res.headersSent) {
              sendJson(res, 502, { error: `Server PC upload bridge error: ${err.message}` });
            }
          });
          req.on('error', () => proxyReq.destroy());
          req.pipe(proxyReq);
        } catch (err) {
          sendJson(res, 502, { error: `Forward failed: ${err.message}` });
        }
        return;
      }

      const targetPath = path.join(VIDEOS_DIR, safeName);
      const ws = fs.createWriteStream(targetPath);

      req.pipe(ws);
      ws.on('finish', () => {
        sendJson(res, 201, {
          filename: safeName,
          url: `/videos/${encodeURIComponent(safeName)}`,
          storage: 'local',
        });
      });
      ws.on('error', (err) => {
        sendJson(res, 500, { error: `Upload failed: ${err.message}` });
      });
      return;
    }

    // Receive exact asset file pushed from Admin/Coding PC -> Server PC (videos/, posters/, subtitles/)
    if (pathname === '/api/admin/receive-asset' && req.method === 'POST') {
      if (!requireAdminOrHeader(req, res)) return;
      const relRaw = decodeURIComponent(String(req.headers['x-target-path'] || '')).replace(/\\/g, '/').replace(/^\/+/, '');
      const allowedRoots = [
        { prefix: 'videos/', dir: VIDEOS_DIR },
        { prefix: 'public/assets/posters/', dir: POSTERS_DIR },
        { prefix: 'public/assets/subtitles/', dir: path.join(PUBLIC_DIR, 'assets', 'subtitles') },
      ];
      const matched = allowedRoots.find((r) => relRaw.startsWith(r.prefix));
      if (!matched) {
        sendJson(res, 400, { error: 'Invalid x-target-path. Must start with videos/, public/assets/posters/, or public/assets/subtitles/' });
        return;
      }
      const subRel = relRaw.slice(matched.prefix.length);
      if (!subRel || subRel.includes('..')) {
        sendJson(res, 400, { error: 'Invalid relative asset path' });
        return;
      }
      const targetPath = path.normalize(path.join(matched.dir, subRel));
      if (!isWithinDir(targetPath, matched.dir)) {
        sendJson(res, 403, { error: 'Forbidden path' });
        return;
      }
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      const tmpPath = `${targetPath}.incoming.tmp`;
      const ws = fs.createWriteStream(tmpPath);
      req.pipe(ws);
      ws.on('finish', () => {
        try {
          fs.renameSync(tmpPath, targetPath);
          sendJson(res, 201, { ok: true, path: relRaw });
        } catch (err) {
          sendJson(res, 500, { error: err.message });
        }
      });
      ws.on('error', (err) => {
        fs.rmSync(tmpPath, { force: true });
        sendJson(res, 500, { error: `Asset write failed: ${err.message}` });
      });
      return;
    }

    // Raw binary poster upload -> Cloudflare R2 (if configured) OR e:\server\public\assets\posters\ (+ GitHub sync)
    if (pathname === '/api/upload/poster' && req.method === 'POST') {
      if (!requireAdmin(req, res)) return;
      const rawName = decodeURIComponent(req.headers['x-file-name'] || 'poster.png');
      const ext = path.extname(rawName).toLowerCase();
      if (!IMAGE_EXTS.has(ext)) {
        sendJson(res, 400, { error: 'Unsupported image format. Use PNG, JPG, or WebP.' });
        return;
      }
      const safeName = sanitizeFilename(rawName, '.png');

      if (R2_ENABLED) {
        try {
          const contentType = MIME_TYPES[ext] || 'image/jpeg';
          const { url } = await streamUploadToR2(req, `posters/${safeName}`, contentType);
          sendJson(res, 201, { filename: safeName, url, storage: 'r2' });
        } catch (err) {
          console.error('[R2 Poster Upload Error]', err.message);
          sendJson(res, 502, { error: err.message });
        }
        return;
      }

      const targetPath = path.join(POSTERS_DIR, safeName);
      const ws = fs.createWriteStream(targetPath);

      req.pipe(ws);
      ws.on('finish', () => {
        pushRemotePosterSync(safeName, targetPath);
        if (githubSyncState.enabled) {
          githubSyncState.queue = githubSyncState.queue.then(async () => {
            try {
              const buf = fs.readFileSync(targetPath);
              await githubUpsertFile(`public/assets/posters/${safeName}`, buf, `Upload poster ${safeName}`);
            } catch (err) {
              console.error('[GitHub Poster Sync Error]', err.message);
            }
          });
        }
        sendJson(res, 201, {
          filename: safeName,
          url: `/assets/posters/${encodeURIComponent(safeName)}`,
          storage: 'local',
        });
      });
      ws.on('error', (err) => {
        sendJson(res, 500, { error: `Upload failed: ${err.message}` });
      });
      return;
    }

    // --- ANDROID APK DIRECT DOWNLOAD ---
    if (pathname === '/download/KinoKH.apk' && (req.method === 'GET' || req.method === 'HEAD')) {
      const apkPath = path.join(PUBLIC_DIR, 'downloads', 'KinoKH.apk');
      if (fs.existsSync(apkPath) && fs.statSync(apkPath).isFile()) {
        const stat = fs.statSync(apkPath);
        res.writeHead(200, {
          'Content-Type': 'application/vnd.android.package-archive',
          'Content-Disposition': 'attachment; filename="KinoKH.apk"',
          'Content-Length': stat.size,
          'Cache-Control': 'no-cache',
        });
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        const stream = fs.createReadStream(apkPath);
        stream.on('error', () => res.destroy());
        stream.pipe(res);
        return;
      }
      res.writeHead(302, {
        Location: `https://github.com/${GITHUB_REPO}/releases/latest/download/KinoKH.apk`,
        'Cache-Control': 'no-cache',
      });
      res.end();
      return;
    }

    // --- SEO ROUTES: /robots.txt & /sitemap.xml ---
    if (pathname === '/robots.txt' && (req.method === 'GET' || req.method === 'HEAD')) {
      const origin = getOrigin(req);
      const body = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${origin}/sitemap.xml`,
        '',
      ].join('\n');
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
        'Cache-Control': 'public, max-age=3600',
      });
      res.end(req.method === 'HEAD' ? '' : body);
      return;
    }

    if (pathname === '/sitemap.xml' && (req.method === 'GET' || req.method === 'HEAD')) {
      const origin = getOrigin(req);
      const movies = getMovies();
      const today = new Date().toISOString().split('T')[0];
      const urls = [
        `  <url>\n    <loc>${escapeXml(`${origin}/`)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`,
        ...movies.map((m) => {
          const lastmod = (m.createdAt || new Date().toISOString()).split('T')[0];
          return `  <url>\n    <loc>${escapeXml(`${origin}/watch/${encodeURIComponent(m.id)}`)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
        }),
      ];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
      res.writeHead(200, {
        'Content-Type': 'application/xml; charset=utf-8',
        'Content-Length': Buffer.byteLength(xml),
        'Cache-Control': 'no-cache',
      });
      res.end(req.method === 'HEAD' ? '' : xml);
      return;
    }

    // --- LOCAL VIDEO STREAMING WITH HTTP RANGE (+ Drive E: Tunnel Redirect on Cloud) ---
    if (pathname.startsWith('/videos/')) {
      if (req.method === 'OPTIONS') {
        res.writeHead(204, {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
          'Access-Control-Allow-Headers': 'Range, Content-Type',
          'Access-Control-Max-Age': '86400',
        });
        res.end();
        return;
      }
      const rel = pathname.slice('/videos/'.length);
      const safePath = path.normalize(path.join(VIDEOS_DIR, rel));
      if (!isWithinDir(safePath, VIDEOS_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (!fs.existsSync(safePath) && runtimeVideoOrigin) {
        res.writeHead(302, {
          Location: `${runtimeVideoOrigin}${req.url}`,
          'Cache-Control': 'no-cache',
          'Access-Control-Allow-Origin': '*',
        });
        res.end();
        return;
      }
      streamFileWithRange(req, res, safePath);
      return;
    }

    // --- STATIC PUBLIC FILES ---
    if (pathname !== '/' && pathname !== '/index.html') {
      let filePath = path.join(PUBLIC_DIR, pathname);
      filePath = path.normalize(filePath);
      if (!isWithinDir(filePath, PUBLIC_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        streamFileWithRange(req, res, filePath);
        return;
      }
    }

    // Dynamic SEO-enriched HTML for / and SPA routes (including /watch/:id)
    const seoHtml = buildSeoHtml(req, pathname);
    if (seoHtml !== null) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': Buffer.byteLength(seoHtml),
        'Cache-Control': 'no-cache',
      });
      res.end(req.method === 'HEAD' ? '' : seoHtml);
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  } catch (err) {
    console.error('[Server Error]', err);
    if (!res.headersSent) {
      sendJson(res, err.statusCode || 500, { error: err.message || 'Internal Server Error' });
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n🎬 KinoKH Cinema Server is running!`);
  console.log(`   ➜ Local:   http://localhost:${PORT}`);
  console.log(`   ➜ Videos:  ${VIDEOS_DIR}`);
  console.log(`   ➜ Cloud:   ${IS_CLOUD_EPHEMERAL ? 'Render/Cloud' : 'Local PC'} | GitHub Auto-Save: ${githubSyncState.enabled ? 'ON' : 'OFF'} | Cloudflare R2: ${R2_ENABLED ? 'ON' : 'OFF'}\n`);
  syncMoviesFromGithubOnStart();
});
