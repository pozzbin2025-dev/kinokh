/* =========================================================
   KinoKH — Flagship Cinema Streaming Client Application
   ========================================================= */

const I18N = {
  km: {
    navHome: 'ទំព័រដើម',
    navKhmerClassic: 'រឿងបុរាណខ្មែរ',
    navMovies: 'ភាពយន្ត',
    navSeries: 'រឿងភាគ',
    navAnime: 'គំនូរជីវចល',
    navWatchlist: 'បញ្ជីខ្ញុំ',
    navLocal: 'បណ្ណាល័យក្នុងម៉ាស៊ីន',
    khmerClassicTitle: 'រឿងព្រេងបុរាណខ្មែរ',
    khmerClassicBadge: 'រឿងខ្លី ២–៣ នាទី • HD ភ្លេងខ្មែរ',
    topChartsBadge: 'TOP 8',
    offlineReadyBadge: 'ទស្សនាគ្មានអ៊ីនធឺណិត',
    viewAll: 'មើលទាំងអស់ ›',
    typeKhmerClassic: 'រឿងបុរាណខ្មែរ',
    searchPlaceholder: 'ស្វែងរករឿង ប្រភេទ ឬតារាសម្ដែង...',
    addMovie: 'បន្ថែមរឿង',
    watchNow: 'ទស្សនាឥឡូវ',
    resumeWatching: 'បន្តទស្សនា',
    moreInfo: 'ព័ត៌មានលម្អិត',
    continueWatching: 'បន្តទស្សនា',
    clearHistory: 'សម្អាតប្រវត្តិ',
    trendingTitle: 'រឿងពេញនិយមប្រចាំសប្តាហ៍',
    allCatalog: 'បណ្តុំភាពយន្តទាំងអស់',
    sortFeatured: 'ណែនាំពិសេស',
    sortRating: 'ពិន្ទុខ្ពស់បំផុត',
    sortNewest: 'ថ្មីបំផុត',
    sortPopular: 'អ្នកមើលច្រើនបំផុត',
    emptyTitle: 'មិនមានរឿងដែលត្រូវគ្នាទេ',
    emptyDesc: 'សាកល្បងស្វែងរកពាក្យផ្សេង ឬចុច «បន្ថែមរឿង» ដើម្បីផ្ទុករឿងផ្ទាល់ខ្លួនរបស់អ្នក។',
    showAll: 'បង្ហាញរឿងទាំងអស់',
    localFolderTitle: 'បណ្ណាល័យវីដេអូក្នុងម៉ាស៊ីន',
    refresh: 'ធ្វើបច្ចុប្បន្នភាព',
    localFolderHint: 'បណ្ដុំឯកសារវីដេអូ (.mp4, .webm, .mkv) ដែលរក្សាទុកក្នុងម៉ាស៊ីនមេសម្រាប់ទស្សនាភ្លាមៗដោយគ្មានអ៊ីនធឺណិត។ អ្នកអាចចុច «បន្ថែមរឿង» ដើម្បីផ្ទុកវីដេអូថ្មីចូល។',
    footerTagline: 'រោងកុនអនឡាញពេញអេក្រង់ — ទស្សនាភាពយន្ត រឿងបុរាណខ្មែរ រឿងភាគ និងបណ្ណាល័យវីដេអូរបស់អ្នកដោយរលូនកម្រិត 4K UHD។',
    footerBrowse: 'ស្វែងរកប្រភេទ',
    footerLibrary: 'បណ្ណាល័យរបស់អ្នក',
    footerShortcutsTitle: 'គ្រាប់ចុចរហ័សក្នុងរោងកុន',
    scPlayPause: 'លេង / ផ្អាក',
    scFullscreen: 'ពេញអេក្រង់',
    scSeek: 'រំលង ±10 វិនាទី',
    scSubtitles: 'បើក / បិទអក្សររត់',
    scSearch: 'ស្វែងរកភាពយន្ត',
    serverOnline: 'ម៉ាស៊ីនមេដំណើរការល្អ • HD / 4K Ready',
    backHome: 'ត្រឡប់ទៅទំព័រដើម',
    lightsOut: 'បិទភ្លើង',
    lightsOn: 'បើកភ្លើង',
    upNext: 'ភាគបន្ទាប់',
    playNow: 'លេងឥឡូវ',
    switchServer: 'ប្ដូរ Server',
    subtitles: 'អក្សររត់ (Subtitles)',
    subSize: 'ទំហំអក្សរ',
    speed: 'ល្បឿនលេង',
    servers: 'ម៉ាស៊ីនមេ (Servers)៖',
    saveList: 'រក្សាទុក',
    savedList: 'បានរក្សាទុក',
    share: 'ចែករំលែក',
    deleteMovie: 'លុបរឿងនេះ',
    confirmDelete: 'ចុចម្ដងទៀតដើម្បីលុប?',
    episodesTitle: 'ជ្រើសរើសភាគ (Episodes)',
    episodesWord: 'ភាគ',
    reviewsTitle: 'មតិយោបល់ និងការវាយតម្លៃ',
    yourRating: 'ការវាយតម្លៃ៖',
    commentAuthorPlaceholder: 'ឈ្មោះរបស់អ្នក...',
    commentTextPlaceholder: 'សរសេរមតិយោបល់អំពីភាពយន្តនេះ...',
    postComment: 'បញ្ជូនមតិ',
    relatedMovies: 'ភាពយន្តណែនាំបន្ត',
    addMovieTitle: 'បន្ថែម ឬ ផ្ទុកឡើងភាពយន្តថ្មី',
    addMovieSubtitle: 'ផ្ទុកឯកសារវីដេអូផ្ទាល់ ឬភ្ជាប់តំណ MP4 / YouTube ដើម្បីទស្សនាពេញអេក្រង់',
    tabLocalUpload: 'ផ្ទុកវីដេអូពីម៉ាស៊ីន (.mp4/.mkv)',
    tabUrlLink: 'ភ្ជាប់តំណ URL / YouTube',
    fieldTitleKh: 'ចំណងជើងរឿង (ខ្មែរ) *',
    phTitleKh: 'ឧ. អាថ៌កំបាំងរាត្រី',
    fieldTitleEn: 'ចំណងជើង (English)',
    fieldType: 'ប្រភេទកម្មវិធី',
    optKhmerClassic: 'រឿងបុរាណខ្មែរ (Khmer Classic)',
    optMovie: 'ភាពយន្ត (Movie)',
    optSeries: 'រឿងភាគ (Series)',
    optAnime: 'គំនូរជីវចល (Anime)',
    fieldYear: 'ឆ្នាំផលិត',
    fieldQuality: 'គុណភាព',
    fieldGenres: 'ប្រភេទរឿង (ខណ្ឌដោយសញ្ញាក្បៀស)',
    phGenres: 'សកម្មភាព, ផ្សងព្រេង',
    genresLabel: 'ប្រភេទរឿង',
    fieldDuration: 'រយៈពេល',
    dropVideoText: 'ចុចជ្រើសរើស ឬ អូសឯកសារវីដេអូ (.mp4, .webm, .mkv) មកទីនេះ',
    fieldVideoUrl: 'តំណវីដេអូ MP4 ឬ តំណ YouTube / Embed',
    fieldPosterFile: 'រូបភាព Poster (ជ្រើសពីម៉ាស៊ីន)',
    choosePosterBtn: 'ជ្រើសរើសរូបភាព JPG / PNG',
    fieldPosterUrl: 'ឬ តំណរូបភាព Poster URL',
    fieldSynopsis: 'សាច់រឿងសង្ខេប',
    phSynopsis: 'ពិពណ៌នាសង្ខេបអំពីសាច់រឿង...',
    cancel: 'បោះបង់',
    saveAndWatch: 'រក្សាទុកភាពយន្ត',
    allGenres: 'ទាំងអស់',
    typeMovie: 'ភាពយន្ត',
    typeSeries: 'រឿងភាគ',
    typeAnime: 'គំនូរជីវចល',
    directorLabel: 'អ្នកដឹកនាំរឿង',
    castLabel: 'តារាសម្ដែង',
    languageLabel: 'ភាសា',
    viewsLabel: 'អ្នកទស្សនា',
    subOff: 'បិទអក្សររត់ (Off)',
    toastAddedList: 'បានបន្ថែមទៅ «បញ្ជីខ្ញុំ» រួចរាល់!',
    toastRemovedList: 'បានដកចេញពី «បញ្ជីខ្ញុំ»។',
    toastLinkCopied: 'បានចម្លងតំណភាពយន្តរួចរាល់!',
    toastCommentSaved: 'អរគុណសម្រាប់មតិយោបល់របស់អ្នក!',
    toastMovieAdded: 'បានបន្ថែមភាពយន្តថ្មីដោយជោគជ័យ!',
    toastMovieDeleted: 'បានលុបភាពយន្តចេញពីបញ្ជី។',
    toastHistoryCleared: 'បានសម្អាតប្រវត្តិទស្សនារួចរាល់។',
    addEpisode: 'បន្ថែមភាគ',
    addEpisodeTitle: 'បន្ថែម ឬ គ្រប់គ្រងភាគ',
    seriesEp1Hint: '💡 អ្នកអាចដាក់ភាគទី ១ ឥឡូវនេះ ហើយចុច «+ បន្ថែមភាគ» ពេលក្រោយដើម្បីដាក់ភាគទី ២, ៣... រហូតដល់ភាគបញ្ចប់!',
    fieldEp1Title: 'ចំណងជើងភាគទី ១ (ជាជម្រើស)',
    phEp1Title: 'ភាគទី ១៖ ចាប់ផ្ដើមសាច់រឿង',
    markAsFinale: 'ភាគបញ្ចប់ (ចប់)',
    fieldEpNumber: 'លេខភាគ *',
    fieldEpTitleKh: 'ចំណងជើងភាគ (ខ្មែរ)',
    phEpTitleKh: 'ឧ. ភាគទី ២៖ ដំណើរផ្សងព្រេងថ្មី',
    fieldEpTitleEn: 'ចំណងជើងភាគ (English)',
    saveEpisodeBtn: 'រក្សាទុកភាគថ្មី',
    existingEpisodes: 'ភាគដែលមានស្រាប់',
    finaleTag: 'ភាគបញ្ចប់',
    toastEpisodeAdded: 'បានបន្ថែមភាគថ្មីដោយជោគជ័យ!',
    toastEpisodeDeleted: 'បានលុបភាគនេះចេញពីបញ្ជី។',
    welcomeBadge: 'រោងកុនផ្ទាល់ខ្លួន • Ready for Your Movies',
    welcomeTitle: 'បញ្ជីភាពយន្តទទេរស្អាត និងរួចរាល់ហើយ!',
    welcomeDesc: 'អ្នកអាចចុច «+ បន្ថែមរឿងថ្មី» ដើម្បីផ្ទុកភាពយន្ត ឬរឿងភាគ (ភាគទី ១ ដល់ភាគបញ្ចប់) ដែលអ្នកកំពុង Download ចូលមកក្នុងវេបសាយរបស់អ្នកឥឡូវនេះ។',
    welcomeAddCta: 'បន្ថែមវីដេអូ ១ ភាគ / URL',
    welcomeFolderCta: 'ផ្ទុករឿងទាំងថត (Folder មានច្រើនភាគ)',
    tabFolderUpload: '📁 ផ្ទុកទាំងថត (Folder)',
    dropFolderText: 'ចុចជ្រើសរើសថត (Folder) ឬ អូសថតរឿងទាំងមូលមកទម្លាក់ទីនេះ — ប្រព័ន្ធនឹងទាញភាគទាំងអស់ចូលដោយស្វ័យប្រវត្តិ!',
    dropFolderSubtext: 'គាំទ្រ .mp4, .mkv, .webm, .mov • រៀបលេខភាគ ១, ២, ៣... ស្វ័យប្រវត្តិ • ទាញរូប Poster ក្នុងថតដោយស្វ័យប្រវត្តិ',
    folderMarkLastFinale: 'ភាគចុងក្រោយជាភាគបញ្ចប់ (ចប់)',
    localFoldersTitle: 'ថតរឿងភាគក្នុងម៉ាស៊ីន (នាំចូលទាំងអស់ក្នុង ១ ចុច)',
    importWholeFolder: '+ នាំចូលទាំងអស់',
    publishToCatalog: '+ ដាក់ចូលទំព័រដើម',
    ownerLoginLink: '🔒 ចូលជាម្ចាស់វេបសាយ',
    ownerLogout: '👑 ចាកចេញ',
    ownerLoginTitle: '🔒 ចូលជាម្ចាស់វេបសាយ (Owner)',
    ownerLoginDesc: 'សម្រាប់តែម្ចាស់វេបសាយប៉ុណ្ណោះ ដើម្បីបន្ថែម ឬគ្រប់គ្រងភាពយន្ត និងភាគថ្មីៗ។',
    ownerPasswordLabel: 'លេខសម្ងាត់ម្ចាស់វេបសាយ *',
    ownerLoginSubmit: 'ចូលគ្រប់គ្រង',
    toastOwnerLoggedIn: 'បានចូលជាម្ចាស់វេបសាយដោយជោគជ័យ!',
    toastOwnerLoggedOut: 'បានចាកចេញពីរបៀបម្ចាស់វេបសាយហើយ។',
    communityBadge: 'ទទួលដំណឹងភាគថ្មីៗ',
    communityTitle: 'កុំឲ្យខកខានរឿង និងភាគថ្មី!',
    communityDesc: 'ចុច Subscribe YouTube & Follow Facebook Page ផ្លូវការរបស់ KinoKH ដើម្បីទទួលដំណឹងពេលចេញភាគថ្មីភ្លាមៗ។',
    ctaSubscribeYt: 'Subscribe YouTube',
    ctaFollowFb: 'Follow Facebook Page',
    fieldVideoUrlMulti: 'តំណវីដេអូ MP4 / YouTube / Google Drive (១ បន្ទាត់ = ១ ភាគ!)',
    phVideoUrlMulti: 'បិទភ្ជាប់ ១ Link សម្រាប់ភាពយន្ត ឬ ច្រើនបន្ទាត់សម្រាប់រឿងភាគ៖\nhttps://youtu.be/ep1\nhttps://youtu.be/ep2\nhttps://drive.google.com/file/d/.../view',
    allYears: 'ឆ្នាំទាំងអស់',
    allStatus: 'ស្ថានភាពទាំងអស់',
    statusCompleted: 'ចប់ (Completed)',
    statusOngoing: 'កំពុងចាក់ (Ongoing)',
    sortRecent: 'ទើបបន្ថែមថ្មីៗ',
    sortTitle: 'តាមអក្ខរក្រម (A–Z)',
    editMovie: 'កែសម្រួល',
    editMovieTitle: '✏️ កែសម្រួលព័ត៌មានភាពយន្ត',
    editMovieSubtitle: 'កែចំណងជើង សាច់រឿង ប្រភេទ ឬប្តូររូប Poster ហើយរក្សាទុកស្វ័យប្រវត្តិ។',
    fieldRating: 'ពិន្ទុ (1–10)',
    fieldFeatured: 'បង្ហាញលើ Hero Banner (រឿងណែនាំ)',
    saveChanges: 'រក្សាទុកការកែប្រែ',
    toastMovieUpdated: 'បានរក្សាទុកការកែប្រែភាពយន្តដោយជោគជ័យ!',
    prevPage: '‹ មុន',
    nextPage: 'បន្ទាប់ ›',
    completedShort: 'ចប់',
    ongoingShort: 'កំពុងចាក់',
    editVideoLinks: '✏️ ប្តូរតំណវីដេអូ',
    edEpisodeUrlsLabel: '🔗 តំណវីដេអូ / ភាគទាំងអស់ (១ បន្ទាត់ = ១ ភាគ — YouTube, Google Drive, R2 MP4)',
    edEpisodeUrlsHint: '💡 ទុកនៅដដែលបើមិនចង់ប្តូរតំណវីដេអូ ឬលុបតំណ /videos/... ចាស់ចោលហើយបិទភ្ជាប់តំណ YouTube / Google Drive / R2 ថ្មីចូល!',
    navRequest: 'ស្នើសុំរឿង',
    requestMovieCta: '🎬 ស្នើសុំរឿង',
    requestModalTitle: '🎬 ស្នើសុំភាពយន្ត ឬរឿងភាគថ្មី',
    requestModalDesc: 'ចង់មើលរឿងណាដែលមិនទាន់មានលើ KinoKH? សរសេរឈ្មោះរឿងខាងក្រោម ម្ចាស់វេបសាយនឹងដាក់ជូនឆាប់ៗ!',
    reqTitleLabel: 'ឈ្មោះភាពយន្ត ឬរឿងភាគ *',
    reqTitlePh: 'ឧ. រឿងភាគចិន... ឬឈ្មោះជាភាសាអង់គ្លេស',
    reqAuthorLabel: 'ឈ្មោះរបស់អ្នក',
    reqNoteLabel: 'កំណត់សម្គាល់បន្ថែម',
    reqNotePh: 'ឧ. និយាយខ្មែរ / Sub ខ្មែរ / ឆ្នាំផលិត...',
    reqSubmitBtn: 'ផ្ញើសំណើរឿង',
    recentRequestsTitle: 'បញ្ជីរឿងដែលអ្នកទស្សនាស្នើសុំថ្មីៗ',
    toastRequestSent: 'អរគុណ! បានផ្ញើសំណើរឿងទៅម្ចាស់វេបសាយរួចរាល់!',
    vipBtn: 'ទិញ VIP',
    vipActiveBtn: 'សមាជិក VIP',
    vipManage: 'គ្រប់គ្រង VIP',
    vipLockTitle: 'ភាគនេះសម្រាប់សមាជិក VIP ប៉ុណ្ណោះ!',
    vipLockDesc: 'អ្នកអាចទស្សនា Free ២ ភាគដំបូង (ភាគទី ១ និងភាគទី ២)។ សូមទិញ VIP ឬបញ្ចូលកូដ VIP ដើម្បីទស្សនាគ្រប់រឿងដល់ភាគបញ្ចប់!',
    vipUnlockNow: '👑 ទិញ VIP / បញ្ចូលកូដ',
    vipWatchFreeEp: 'មើលភាគទី ១ (Free)',
    vipModalTitle: 'បើកសិទ្ធិ VIP — ទស្សនាគ្រប់រឿងដល់ភាគបញ្ចប់!',
    vipModalSubtitle: 'ភាគទី ១ និង ភាគទី ២ មើល Free • ទិញ VIP ដើម្បីបើកភាគទី ៣ រហូតដល់ចប់គ្រប់រឿងទាំងអស់!',
    vipLogout: 'ចាកចេញ VIP',
    vipPlan1: 'កញ្ចប់ ១ ខែ',
    vipPlan2: 'ពេញនិយម • ៣ ខែ',
    vipPlan3: 'សន្សំច្រើន • ១ ឆ្នាំ',
    vipEnterCodeLabel: '🔑 មានកូដ VIP រួចហើយ? បញ្ចូលកូដខាងក្រោមដើម្បីបើកភ្លាម៖',
    vipActivateBtn: 'បើកសិទ្ធិ VIP',
    toastVipActivated: '🎉 អបអរសាទរ! អ្នកបានបើកសិទ្ធិ VIP ជោគជ័យហើយ!',
    toastVipLoggedOut: 'បានចាកចេញពីគណនី VIP ហើយ។',
    appBtnShort: 'App',
    installAndroidApp: '📲 ដំឡើងកម្មវិធី Android',
    downloadApkLink: '📥 ទាញយក KinoKH.apk',
    downloadApkCta: 'ទាញយកឯកសារ KinoKH.apk (Android APK • 569 KB)',
    mobHome: 'ដើម',
    mobSeries: 'រឿងភាគ',
    mobSearch: 'ស្វែងរក',
    mobSaved: 'បញ្ជីខ្ញុំ',
    mobApp: 'App',
    androidBannerTitle: 'ទាញយកកម្មវិធី KinoKH Android',
    androidBannerDesc: 'ចុចទាញយក KinoKH.apk ឬដំឡើងពេញអេក្រង់!',
    installNow: 'ទាញយក',
    androidModalTitle: 'កម្មវិធី KinoKH លើទូរស័ព្ទ Android',
    androidModalSubtitle: 'ទាញយក KinoKH.apk ឬដំឡើងចូលទូរស័ព្ទក្នុង ២ វិនាទី — មើលរឿងពេញអេក្រង់!',
    installAndroidPrimary: 'ឬ ដំឡើងភ្លាមតាម Chrome (មិនបាច់ទាញ APK)',
    androidStepsHeading: '📋 របៀបដំឡើងលើទូរស័ព្ទ Android៖',
    androidStep1: 'វិធីទី ១ (APK)៖ ចុច «ទាញយកឯកសារ KinoKH.apk» ខាងលើ → បើកឯកសារ → ចុច Install។',
    androidStep2: 'វិធីទី ២ (Chrome)៖ ចុច ⋮ នៅជ្រុងខាងលើស្ដាំក្នុង Google Chrome។',
    androidStep3: 'ចុច «Install app» ឬ «Add to Home screen» → Install ជាការស្រេច!',
  },
  en: {
    navHome: 'Home',
    navKhmerClassic: 'Khmer Classics',
    navMovies: 'Movies',
    navSeries: 'Series',
    navAnime: 'Anime',
    navWatchlist: 'My List',
    navLocal: 'Local Library',
    khmerClassicTitle: 'Khmer Classic Folktales',
    khmerClassicBadge: '2–3 Min Short Films • HD Khmer Score',
    topChartsBadge: 'TOP 8',
    offlineReadyBadge: 'Offline Ready',
    viewAll: 'View All ›',
    typeKhmerClassic: 'Khmer Classic',
    searchPlaceholder: 'Search titles, genres, cast...',
    addMovie: 'Add Movie',
    watchNow: 'Watch Now',
    resumeWatching: 'Resume',
    moreInfo: 'More Info',
    continueWatching: 'Continue Watching',
    clearHistory: 'Clear History',
    trendingTitle: 'Trending Top This Week',
    allCatalog: 'Full Movie Catalog',
    sortFeatured: 'Featured',
    sortRating: 'Highest Rated',
    sortNewest: 'Newest First',
    sortPopular: 'Most Viewed',
    emptyTitle: 'No matching movies found',
    emptyDesc: 'Try another keyword or click "Add Movie" to upload your own films.',
    showAll: 'Show All Movies',
    localFolderTitle: 'Local Video Library',
    refresh: 'Refresh',
    localFolderHint: 'Stream locally stored video files (.mp4, .webm, .mkv) instantly offline. Click "Add Movie" anytime to upload new films to your server.',
    footerTagline: 'Full-screen online cinema — stream movies, Khmer classics, series, and your local video library smoothly in 4K UHD.',
    footerBrowse: 'Browse',
    footerLibrary: 'Your Library',
    footerShortcutsTitle: 'Cinema Shortcuts',
    scPlayPause: 'Play / Pause',
    scFullscreen: 'Fullscreen',
    scSeek: 'Seek ±10 seconds',
    scSubtitles: 'Toggle Subtitles',
    scSearch: 'Focus Search',
    serverOnline: 'Server Healthy • HD / 4K Ready',
    backHome: 'Back to Browse',
    lightsOut: 'Lights Out',
    lightsOn: 'Lights On',
    upNext: 'Up Next',
    playNow: 'Play Now',
    switchServer: 'Switch Server',
    subtitles: 'Subtitles',
    subSize: 'Subtitle Size',
    speed: 'Playback Speed',
    servers: 'Servers:',
    saveList: 'Save',
    savedList: 'Saved',
    share: 'Share',
    deleteMovie: 'Delete Movie',
    confirmDelete: 'Click again to delete',
    episodesTitle: 'Episodes',
    episodesWord: 'Episodes',
    reviewsTitle: 'Reviews & Ratings',
    yourRating: 'Your rating:',
    commentAuthorPlaceholder: 'Your name...',
    commentTextPlaceholder: 'Write a review about this title...',
    postComment: 'Post Review',
    relatedMovies: 'Up Next Recommendations',
    addMovieTitle: 'Add or Upload a New Movie',
    addMovieSubtitle: 'Upload a local video file or link a direct MP4 / YouTube stream for cinema playback',
    tabLocalUpload: 'Upload Local Video (.mp4/.mkv)',
    tabUrlLink: 'Direct URL / YouTube Link',
    fieldTitleKh: 'Khmer Title *',
    phTitleKh: 'e.g. Angkor Shadow',
    fieldTitleEn: 'English Title',
    fieldType: 'Category',
    optKhmerClassic: 'Khmer Classic',
    optMovie: 'Movie',
    optSeries: 'Series',
    optAnime: 'Anime',
    fieldYear: 'Release Year',
    fieldQuality: 'Quality',
    fieldGenres: 'Genres (comma-separated)',
    phGenres: 'Action, Adventure',
    genresLabel: 'Genres',
    fieldDuration: 'Duration',
    dropVideoText: 'Click to select or drag a video file (.mp4, .webm, .mkv) here',
    fieldVideoUrl: 'Direct MP4 URL or YouTube / Embed URL',
    fieldPosterFile: 'Poster Image (optional)',
    choosePosterBtn: 'Choose JPG / PNG Image',
    fieldPosterUrl: 'Or Poster Image URL',
    fieldSynopsis: 'Synopsis',
    phSynopsis: 'Write a short synopsis of the film...',
    cancel: 'Cancel',
    saveAndWatch: 'Save Movie',
    allGenres: 'All',
    typeMovie: 'Movie',
    typeSeries: 'Series',
    typeAnime: 'Anime',
    directorLabel: 'Director',
    castLabel: 'Cast',
    languageLabel: 'Audio / Sub',
    viewsLabel: 'Views',
    subOff: 'Off',
    toastAddedList: 'Added to My List!',
    toastRemovedList: 'Removed from My List.',
    toastLinkCopied: 'Movie link copied to clipboard!',
    toastCommentSaved: 'Review posted! Thank you.',
    toastMovieAdded: 'New movie added successfully!',
    toastMovieDeleted: 'Movie deleted.',
    toastHistoryCleared: 'Watch history cleared.',
    addEpisode: 'Add Episode',
    addEpisodeTitle: 'Add & Manage Episodes',
    seriesEp1Hint: '💡 Start by uploading Episode 1 now — you can click "+ Add Episode" anytime to add Episode 2, 3... up to the Finale!',
    fieldEp1Title: 'Episode 1 Title (optional)',
    phEp1Title: 'Ep 1: The Beginning',
    markAsFinale: 'Mark as Finale',
    fieldEpNumber: 'Episode # *',
    fieldEpTitleKh: 'Episode Title (Khmer)',
    phEpTitleKh: 'e.g. Ep 2: New Journey',
    fieldEpTitleEn: 'Episode Title (English)',
    saveEpisodeBtn: 'Save Episode',
    existingEpisodes: 'Existing Episodes',
    finaleTag: 'Finale',
    toastEpisodeAdded: 'New episode added successfully!',
    toastEpisodeDeleted: 'Episode removed.',
    welcomeBadge: 'Personal Cinema • Ready for Your Movies',
    welcomeTitle: 'Your Cinema Catalog Is Clean & Ready!',
    welcomeDesc: 'Click "+ Add Movie" to upload your downloaded movies or series (start with Episode 1 and add up to the Finale anytime).',
    welcomeAddCta: 'Add Single Video / URL',
    welcomeFolderCta: 'Upload Whole Folder (All Episodes)',
    tabFolderUpload: '📁 Whole Folder',
    dropFolderText: 'Click to pick a folder or drag & drop an entire series folder here — all episodes import automatically!',
    dropFolderSubtext: 'Supports .mp4, .mkv, .webm, .mov • Auto-sorts EP 1, 2, 3... • Auto-detects Poster image',
    folderMarkLastFinale: 'Mark last episode as Finale',
    localFoldersTitle: 'Series Folders in Local Library (1-Click Import)',
    importWholeFolder: '+ Import All',
    publishToCatalog: '+ Publish to Homepage',
    ownerLoginLink: '🔒 Owner Login',
    ownerLogout: '👑 Owner • Sign Out',
    ownerLoginTitle: '🔒 Owner Login',
    ownerLoginDesc: 'Restricted to the site owner to upload, edit, or delete movies and episodes.',
    ownerPasswordLabel: 'Owner Password *',
    ownerLoginSubmit: 'Sign In',
    toastOwnerLoggedIn: 'Signed in as Owner!',
    toastOwnerLoggedOut: 'Signed out of Owner Mode.',
    communityBadge: 'New Episode Alerts',
    communityTitle: 'Never Miss a New Episode!',
    communityDesc: 'Subscribe to our official YouTube Channel and follow the KinoKH Facebook Page for daily drama & movie updates.',
    ctaSubscribeYt: 'Subscribe on YouTube',
    ctaFollowFb: 'Follow Facebook Page',
    fieldVideoUrlMulti: 'MP4 / YouTube / Google Drive URLs (1 line = 1 episode!)',
    phVideoUrlMulti: 'Paste 1 link for a movie, or multiple lines for a full series:\nhttps://youtu.be/ep1\nhttps://youtu.be/ep2\nhttps://drive.google.com/file/d/.../view',
    allYears: 'All Years',
    allStatus: 'All Status',
    statusCompleted: 'Completed',
    statusOngoing: 'Ongoing',
    sortRecent: 'Recently Added',
    sortTitle: 'Title (A–Z)',
    editMovie: 'Edit',
    editMovieTitle: '✏️ Edit Movie Details',
    editMovieSubtitle: 'Update title, synopsis, genres, status, or poster — changes sync automatically.',
    fieldRating: 'Rating (1–10)',
    fieldFeatured: 'Show on Hero Banner (Featured)',
    saveChanges: 'Save Changes',
    toastMovieUpdated: 'Movie updated successfully!',
    prevPage: '‹ Prev',
    nextPage: 'Next ›',
    completedShort: 'END',
    ongoingShort: 'ONGOING',
    editVideoLinks: '✏️ Edit Video Links',
    edEpisodeUrlsLabel: '🔗 Video / Episode URLs (1 line = 1 episode — YouTube, Google Drive, R2 MP4)',
    edEpisodeUrlsHint: '💡 Leave unchanged to keep existing streams, or replace /videos/... lines with YouTube, Google Drive, or Cloudflare R2 links!',
    navRequest: 'Request Movie',
    requestMovieCta: '🎬 Request Movie',
    requestModalTitle: '🎬 Request a Movie or Series',
    requestModalDesc: 'Looking for a title not on KinoKH yet? Submit it below and we will add it soon!',
    reqTitleLabel: 'Movie / Series Title *',
    reqTitlePh: 'e.g. Title in Khmer or English',
    reqAuthorLabel: 'Your Name',
    reqNoteLabel: 'Notes (optional)',
    reqNotePh: 'e.g. Khmer dub / Khmer sub / release year...',
    reqSubmitBtn: 'Send Request',
    recentRequestsTitle: 'Recent Viewer Requests',
    toastRequestSent: 'Thank you! Your movie request has been submitted.',
    vipBtn: 'Get VIP',
    vipActiveBtn: 'VIP Active',
    vipManage: 'Manage VIP',
    vipLockTitle: 'This Episode Is For VIP Members Only!',
    vipLockDesc: 'Episodes 1 & 2 are FREE to watch. Upgrade to VIP or enter your VIP code to unlock Episode 3 through the Finale on all series!',
    vipUnlockNow: '👑 Get VIP / Enter Code',
    vipWatchFreeEp: 'Watch Episode 1 (Free)',
    vipModalTitle: 'Unlock KinoKH VIP — Watch Every Episode!',
    vipModalSubtitle: 'Episodes 1 & 2 are Free • Unlock Episode 3 to Finale across every series on KinoKH!',
    vipLogout: 'Sign Out VIP',
    vipPlan1: '1 Month Pass',
    vipPlan2: 'Popular • 3 Months',
    vipPlan3: 'Best Value • 1 Year',
    vipEnterCodeLabel: '🔑 Already have a VIP code? Enter it below to unlock immediately:',
    vipActivateBtn: 'Activate VIP',
    toastVipActivated: '🎉 Welcome to KinoKH VIP! All episodes are now unlocked!',
    toastVipLoggedOut: 'Signed out of VIP membership.',
    appBtnShort: 'App',
    installAndroidApp: '📲 Install Android App',
    downloadApkLink: '📥 Download KinoKH.apk',
    downloadApkCta: 'Download KinoKH.apk (Android APK • 569 KB)',
    mobHome: 'Home',
    mobSeries: 'Series',
    mobSearch: 'Search',
    mobSaved: 'My List',
    mobApp: 'App',
    androidBannerTitle: 'Get KinoKH Android App',
    androidBannerDesc: 'Download KinoKH.apk or install fullscreen!',
    installNow: 'Get App',
    androidModalTitle: 'KinoKH Android & Mobile App',
    androidModalSubtitle: 'Download KinoKH.apk or install in 2 seconds — watch fullscreen!',
    installAndroidPrimary: 'Or Install Instantly via Chrome (No APK needed)',
    androidStepsHeading: '📋 How to install on Android:',
    androidStep1: 'Option 1 (APK): Tap "Download KinoKH.apk" above → open file → tap Install.',
    androidStep2: 'Option 2 (Chrome): Tap ⋮ in the top-right corner of Chrome.',
    androidStep3: 'Tap "Install app" or "Add to Home screen" → Install!',
  },
};

const GENRE_EN = {
  'រឿងបុរាណខ្មែរ': 'Khmer Classic',
  'មនោសញ្ចេតនា': 'Romance',
  'ប្រវត្តិសាស្ត្រ': 'Historical',
  'អភិនីហារ': 'Fantasy',
  'គំនូរជីវចល': 'Animation',
  'ផ្សងព្រេង': 'Adventure',
  'សកម្មភាព': 'Action',
  'វិទ្យាសាស្ត្រ': 'Sci-Fi',
  'រន្ធត់ចិត្ត': 'Thriller',
  'ភ័យរន្ធត់': 'Horror',
  'អាថ៌កំបាំង': 'Mystery',
  'ជីវិត': 'Drama',
};

const state = {
  lang: localStorage.getItem('kinokh_lang') || 'km',
  subSize: localStorage.getItem('kinokh_sub_size') || 'md',
  brightCinema: localStorage.getItem('kinokh_bright_cinema') === '1',
  isAdmin: false,
  vip: {
    active: false,
    isOwner: false,
    code: '',
    label: '',
    expiresAt: 0,
    freeEpisodes: 2,
    settings: {},
  },
  runtime: {
    isCloudEphemeral: false,
    githubSyncEnabled: false,
    r2StorageEnabled: false,
    lastSyncAt: null,
    lastSyncError: null,
  },
  movies: [],
  localVideos: [],
  localFolders: [],
  userState: {
    watchlist: [],
    likes: [],
    history: {},
  },
  activeView: 'home',
  activeGenre: 'ALL',
  activeYear: 'ALL',
  activeStatus: 'ALL',
  searchQuery: '',
  sortBy: 'featured',
  currentPage: 1,
  pageSize: 24,

  heroIndex: 0,
  heroTimer: null,

  // Watch view state
  currentMovie: null,
  currentEpisodeIndex: 0,
  episodeRangePage: 0,
  currentServerIndex: 0,
  activeSubtitleLang: 'km',
  parsedCues: [],
  controlsHideTimer: null,
  nextEpInterval: null,
  osdTimer: null,
  selectedCommentRating: 5,

  // Upload state
  uploadTab: 'folder',
  selectedVideoFile: null,
  selectedFolderName: '',
  selectedFolderFiles: [],
  selectedFolderPoster: null,
  deleteConfirmArmed: false,

  // Episode manager state
  episodeTargetMovie: null,
  epUploadTab: 'file',
  selectedEpVideoFile: null,

  // Edit movie state
  editTargetMovie: null,
};

// ==================== DOM ELEMENTS ====================
const $ = (id) => document.getElementById(id);

const els = {
  navbar: $('navbar'),
  navLinks: $('navLinks'),
  mobileMenuBtn: $('mobileMenuBtn'),
  watchlistBadge: $('watchlistBadge'),
  searchInput: $('searchInput'),
  searchDropdown: $('searchDropdown'),
  langToggle: $('langToggle'),
  watchLangToggle: $('watchLangToggle'),
  openUploadBtn: $('openUploadBtn'),

  catalogView: $('catalogView'),
  welcomeEmptyHero: $('welcomeEmptyHero'),
  welcomeFolderBtn: $('welcomeFolderBtn'),
  welcomeAddBtn: $('welcomeAddBtn'),
  welcomeLocalBtn: $('welcomeLocalBtn'),
  welcomeLocalBtnText: $('welcomeLocalBtnText'),
  heroSection: $('heroSection'),
  heroBackdrop: $('heroBackdrop'),
  heroBadges: $('heroBadges'),
  heroTitle: $('heroTitle'),
  heroSubtitleEn: $('heroSubtitleEn'),
  heroMeta: $('heroMeta'),
  heroSynopsis: $('heroSynopsis'),
  heroPlayBtn: $('heroPlayBtn'),
  heroPlayLabel: $('heroPlayLabel'),
  heroDetailBtn: $('heroDetailBtn'),
  heroWatchlistBtn: $('heroWatchlistBtn'),
  heroThumbs: $('heroThumbs'),
  heroDots: $('heroDots'),
  heroPrev: $('heroPrev'),
  heroNext: $('heroNext'),

  continueSection: $('continueSection'),
  continueRow: $('continueRow'),
  continueNavBtns: $('continueNavBtns'),
  clearHistoryBtn: $('clearHistoryBtn'),
  khmerClassicSection: $('khmerClassicSection'),
  khmerClassicRow: $('khmerClassicRow'),
  viewAllKhmerBtn: $('viewAllKhmerBtn'),
  trendingSection: $('trendingSection'),
  trendingRow: $('trendingRow'),
  trendingNavBtns: $('trendingNavBtns'),

  browseSection: $('browseSection'),
  browseTitleText: $('browseTitleText'),
  resultCount: $('resultCount'),
  yearFilterSelect: $('yearFilterSelect'),
  statusFilterSelect: $('statusFilterSelect'),
  sortSelect: $('sortSelect'),
  genrePills: $('genrePills'),
  movieGrid: $('movieGrid'),
  catalogPagination: $('catalogPagination'),
  paginationInfo: $('paginationInfo'),
  paginationControls: $('paginationControls'),
  emptyState: $('emptyState'),
  emptyResetBtn: $('emptyResetBtn'),

  localVideosSection: $('localVideosSection'),
  localFoldersWrap: $('localFoldersWrap'),
  localFoldersGrid: $('localFoldersGrid'),
  localVideosGrid: $('localVideosGrid'),
  refreshLocalBtn: $('refreshLocalBtn'),

  // Watch View
  watchView: $('watchView'),
  watchTopbar: $('watchTopbar'),
  backToCatalogBtn: $('backToCatalogBtn'),
  watchHeaderTitle: $('watchHeaderTitle'),
  watchHeaderEp: $('watchHeaderEp'),
  lightsOutBtn: $('lightsOutBtn'),
  lightsOutOverlay: $('lightsOutOverlay'),

  playerContainer: $('playerContainer'),
  videoPlayer: $('videoPlayer'),
  embedPlayer: $('embedPlayer'),
  customSubtitleBox: $('customSubtitleBox'),
  playerOsd: $('playerOsd'),
  playerSpinner: $('playerSpinner'),
  playerFallbackBanner: $('playerFallbackBanner'),
  playerFallbackMsg: $('playerFallbackMsg'),
  switchServerBtn: $('switchServerBtn'),
  fallbackEditMovieBtn: $('fallbackEditMovieBtn'),
  centerPlayBtn: $('centerPlayBtn'),
  nextEpOverlay: $('nextEpOverlay'),
  nextEpTitle: $('nextEpTitle'),
  nextEpCountdown: $('nextEpCountdown'),
  playNextEpNow: $('playNextEpNow'),
  cancelNextEp: $('cancelNextEp'),

  playerControls: $('playerControls'),
  timelineWrap: $('timelineWrap'),
  timelineTooltip: $('timelineTooltip'),
  timelineBuffered: $('timelineBuffered'),
  timelineProgress: $('timelineProgress'),
  timelineThumb: $('timelineThumb'),

  playPauseBtn: $('playPauseBtn'),
  iconPlay: $('iconPlay'),
  iconPause: $('iconPause'),
  prevEpCtrlBtn: $('prevEpCtrlBtn'),
  nextEpCtrlBtn: $('nextEpCtrlBtn'),
  skipBackBtn: $('skipBackBtn'),
  skipFwdBtn: $('skipFwdBtn'),
  muteBtn: $('muteBtn'),
  iconVolHigh: $('iconVolHigh'),
  iconVolMute: $('iconVolMute'),
  volumeSlider: $('volumeSlider'),
  currentTimeLabel: $('currentTimeLabel'),
  durationLabel: $('durationLabel'),

  subtitleBtn: $('subtitleBtn'),
  subtitleMenu: $('subtitleMenu'),
  subtitleOptions: $('subtitleOptions'),
  subSizePicker: $('subSizePicker'),
  enhance2kBtn: $('enhance2kBtn'),
  speedBtn: $('speedBtn'),
  speedMenu: $('speedMenu'),
  pipBtn: $('pipBtn'),
  fullscreenBtn: $('fullscreenBtn'),
  iconFsEnter: $('iconFsEnter'),
  iconFsExit: $('iconFsExit'),

  serverPills: $('serverPills'),
  watchLikeBtn: $('watchLikeBtn'),
  watchLikesCount: $('watchLikesCount'),
  watchSaveBtn: $('watchSaveBtn'),
  watchSaveText: $('watchSaveText'),
  watchShareBtn: $('watchShareBtn'),
  watchShareFbBtn: $('watchShareFbBtn'),
  watchShareTgBtn: $('watchShareTgBtn'),
  watchAddEpisodeBtn: $('watchAddEpisodeBtn'),
  watchEditBtn: $('watchEditBtn'),
  panelAddEpisodeBtn: $('panelAddEpisodeBtn'),

  episodesPanel: $('episodesPanel'),
  episodesCount: $('episodesCount'),
  episodeRangeTabs: $('episodeRangeTabs'),
  episodesGrid: $('episodesGrid'),

  watchPosterThumb: $('watchPosterThumb'),
  watchMovieTitle: $('watchMovieTitle'),
  watchMovieRating: $('watchMovieRating'),
  watchMovieEnTitle: $('watchMovieEnTitle'),
  watchMetaTags: $('watchMetaTags'),
  watchMovieSynopsis: $('watchMovieSynopsis'),
  watchMovieCredits: $('watchMovieCredits'),

  commentsCount: $('commentsCount'),
  commentForm: $('commentForm'),
  commentAuthor: $('commentAuthor'),
  commentText: $('commentText'),
  starPicker: $('starPicker'),
  commentsList: $('commentsList'),
  relatedList: $('relatedList'),

  // Detail Modal
  detailModal: $('detailModal'),
  closeDetailModal: $('closeDetailModal'),
  detailBackdrop: $('detailBackdrop'),
  detailBadges: $('detailBadges'),
  detailTitle: $('detailTitle'),
  detailEnTitle: $('detailEnTitle'),
  detailPlayBtn: $('detailPlayBtn'),
  detailPlayLabel: $('detailPlayLabel'),
  detailWatchlistBtn: $('detailWatchlistBtn'),
  detailShareBtn: $('detailShareBtn'),
  detailAddEpisodeBtn: $('detailAddEpisodeBtn'),
  detailEditBtn: $('detailEditBtn'),
  detailDeleteBtn: $('detailDeleteBtn'),
  detailSynopsis: $('detailSynopsis'),
  detailEpisodesWrap: $('detailEpisodesWrap'),
  detailEpisodesList: $('detailEpisodesList'),
  detailSpecs: $('detailSpecs'),

  // Upload Modal
  uploadModal: $('uploadModal'),
  closeUploadModal: $('closeUploadModal'),
  cancelUploadBtn: $('cancelUploadBtn'),
  uploadForm: $('uploadForm'),
  cloudSyncNotice: $('cloudSyncNotice'),
  epCloudNotice: $('epCloudNotice'),
  urlBatchSummary: $('urlBatchSummary'),
  urlBatchCount: $('urlBatchCount'),
  urlMarkFinale: $('urlMarkFinale'),
  tabPanelFolder: $('tabPanelFolder'),
  tabPanelFile: $('tabPanelFile'),
  tabPanelUrl: $('tabPanelUrl'),
  folderDropzone: $('folderDropzone'),
  upFolderFiles: $('upFolderFiles'),
  folderDropText: $('folderDropText'),
  folderPreviewWrap: $('folderPreviewWrap'),
  folderPreviewName: $('folderPreviewName'),
  folderPreviewCount: $('folderPreviewCount'),
  folderPreviewSize: $('folderPreviewSize'),
  folderMarkFinale: $('folderMarkFinale'),
  folderEpisodeList: $('folderEpisodeList'),
  videoDropzone: $('videoDropzone'),
  upVideoFile: $('upVideoFile'),
  videoDropText: $('videoDropText'),
  upPosterFile: $('upPosterFile'),
  upPosterUrl: $('upPosterUrl'),
  posterPreviewImg: $('posterPreviewImg'),
  posterDropText: $('posterDropText'),
  uploadProgressWrap: $('uploadProgressWrap'),
  uploadProgressFill: $('uploadProgressFill'),
  uploadProgressLabel: $('uploadProgressLabel'),
  submitUploadBtn: $('submitUploadBtn'),
  seriesEp1Panel: $('seriesEp1Panel'),

  // Episode Modal
  episodeModal: $('episodeModal'),
  closeEpisodeModal: $('closeEpisodeModal'),
  cancelEpisodeBtn: $('cancelEpisodeBtn'),
  epModalPoster: $('epModalPoster'),
  epModalMovieSubtitle: $('epModalMovieSubtitle'),
  episodeForm: $('episodeForm'),
  epNumberInput: $('epNumberInput'),
  epDurationInput: $('epDurationInput'),
  epIsFinaleInput: $('epIsFinaleInput'),
  epTitleKhInput: $('epTitleKhInput'),
  epTitleEnInput: $('epTitleEnInput'),
  epTabPanelFile: $('epTabPanelFile'),
  epTabPanelUrl: $('epTabPanelUrl'),
  epVideoDropzone: $('epVideoDropzone'),
  epVideoFile: $('epVideoFile'),
  epVideoDropText: $('epVideoDropText'),
  epVideoUrlInput: $('epVideoUrlInput'),
  epUploadProgressWrap: $('epUploadProgressWrap'),
  epUploadProgressFill: $('epUploadProgressFill'),
  epUploadProgressLabel: $('epUploadProgressLabel'),
  submitEpisodeBtn: $('submitEpisodeBtn'),
  epManageSection: $('epManageSection'),
  epManageCount: $('epManageCount'),
  epManageList: $('epManageList'),

  // Owner Admin Login
  openAdminLoginBtn: $('openAdminLoginBtn'),
  adminLogoutBtn: $('adminLogoutBtn'),
  adminLoginModal: $('adminLoginModal'),
  closeAdminLoginModal: $('closeAdminLoginModal'),
  cancelAdminLoginBtn: $('cancelAdminLoginBtn'),
  adminLoginForm: $('adminLoginForm'),
  adminPasswordInput: $('adminPasswordInput'),
  adminLoginError: $('adminLoginError'),
  submitAdminLoginBtn: $('submitAdminLoginBtn'),

  // Edit Movie Modal
  editMovieModal: $('editMovieModal'),
  closeEditModal: $('closeEditModal'),
  cancelEditBtn: $('cancelEditBtn'),
  editMovieForm: $('editMovieForm'),
  edPosterFile: $('edPosterFile'),
  edPosterUrl: $('edPosterUrl'),
  edPosterPreviewImg: $('edPosterPreviewImg'),
  edPosterDropText: $('edPosterDropText'),
  edEpisodeUrls: $('edEpisodeUrls'),
  edUrlCountPill: $('edUrlCountPill'),
  submitEditBtn: $('submitEditBtn'),

  // Request Movie Modal
  openRequestNavBtn: $('openRequestNavBtn'),
  footerRequestBtn: $('footerRequestBtn'),
  emptyRequestBtn: $('emptyRequestBtn'),
  requestModal: $('requestModal'),
  closeRequestModal: $('closeRequestModal'),
  cancelRequestBtn: $('cancelRequestBtn'),
  requestForm: $('requestForm'),
  reqTitleInput: $('reqTitleInput'),
  reqAuthorInput: $('reqAuthorInput'),
  reqNoteInput: $('reqNoteInput'),
  submitRequestBtn: $('submitRequestBtn'),
  requestsCountPill: $('requestsCountPill'),
  requestsList: $('requestsList'),

  // VIP Modals & Controls
  openVipBtn: $('openVipBtn'),
  navVipLabel: $('navVipLabel'),
  openVipAdminBtn: $('openVipAdminBtn'),
  footerVipAdminBtn: $('footerVipAdminBtn'),
  vipPlayerLock: $('vipPlayerLock'),
  vipLockHeading: $('vipLockHeading'),
  vipLockDesc: $('vipLockDesc'),
  vipLockOpenModalBtn: $('vipLockOpenModalBtn'),
  vipLockBackFreeBtn: $('vipLockBackFreeBtn'),
  vipModal: $('vipModal'),
  closeVipModal: $('closeVipModal'),
  vipActiveBanner: $('vipActiveBanner'),
  vipActiveInfo: $('vipActiveInfo'),
  vipLogoutBtn: $('vipLogoutBtn'),
  vipPriceMonthly: $('vipPriceMonthly'),
  vipPriceQuarterly: $('vipPriceQuarterly'),
  vipPriceYearly: $('vipPriceYearly'),
  vipQrWrap: $('vipQrWrap'),
  vipQrImg: $('vipQrImg'),
  vipPaymentNote: $('vipPaymentNote'),
  vipContactFb: $('vipContactFb'),
  vipContactTg: $('vipContactTg'),
  vipContactPhone: $('vipContactPhone'),
  vipActivateForm: $('vipActivateForm'),
  vipCodeInput: $('vipCodeInput'),
  vipActivateError: $('vipActivateError'),
  submitVipCodeBtn: $('submitVipCodeBtn'),
  vipAdminModal: $('vipAdminModal'),
  closeVipAdminModal: $('closeVipAdminModal'),
  cancelVipAdminBtn: $('cancelVipAdminBtn'),
  vipGenForm: $('vipGenForm'),
  vipGenBtn: $('vipGenBtn'),
  vipGeneratedResult: $('vipGeneratedResult'),
  vipCodesCount: $('vipCodesCount'),
  vipCodesList: $('vipCodesList'),
  vipSettingsForm: $('vipSettingsForm'),
  vipSaveSettingsBtn: $('vipSaveSettingsBtn'),

  backToTopBtn: $('backToTopBtn'),
  toast: $('toast'),

  // Android App / PWA Controls
  openInstallAppBtn: $('openInstallAppBtn'),
  footerInstallAppBtn: $('footerInstallAppBtn'),
  mobileSearchToggleBtn: $('mobileSearchToggleBtn'),
  mobileBottomNav: $('mobileBottomNav'),
  mobileBottomSearchBtn: $('mobileBottomSearchBtn'),
  mobileBottomAppBtn: $('mobileBottomAppBtn'),
  mobileBottomAppLabel: $('mobileBottomAppLabel'),
  mobileWatchlistBadge: $('mobileWatchlistBadge'),
  androidInstallBanner: $('androidInstallBanner'),
  androidBannerInstallBtn: $('androidBannerInstallBtn'),
  androidBannerCloseBtn: $('androidBannerCloseBtn'),
  androidAppModal: $('androidAppModal'),
  closeAndroidAppModal: $('closeAndroidAppModal'),
  androidAlreadyInstalledBox: $('androidAlreadyInstalledBox'),
  installAndroidNowBtn: $('installAndroidNowBtn'),
  installAndroidNowLabel: $('installAndroidNowLabel'),
  androidManualStepsCard: $('androidManualStepsCard'),
  copyAppLinkBtn: $('copyAppLinkBtn'),
  downloadApkBtn: $('downloadApkBtn'),
};

// ==================== HELPERS & LOCALIZATION ====================
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.km[key] || key;
}

function translateGenre(g) {
  if (state.lang === 'en') return GENRE_EN[g] || g;
  return g;
}

function localizeDuration(dur) {
  if (!dur) return '';
  if (state.lang === 'en') {
    return String(dur)
      .replace(/(\d+)\s*ភាគ\s*\(ចប់\)/g, (_, n) => `${n} ${Number(n) === 1 ? 'Episode' : 'Episodes'} (Completed)`)
      .replace(/(\d+)\s*ភាគ/g, (_, n) => `${n} ${Number(n) === 1 ? 'Episode' : 'Episodes'}`);
  }
  return String(dur);
}

function localizeQuality(q) {
  if (!q) return 'HD';
  if (state.lang === 'en') {
    return String(q).replace(/ភ្លេងខ្មែរ/g, 'Khmer Score');
  }
  return String(q);
}

function localizeLanguage(langStr) {
  if (!langStr) return '';
  if (state.lang === 'en') {
    return String(langStr)
      .replace(/អក្សររត់ខ្មែរ\s*•\s*Sub EN/g, 'KH & EN Subtitles')
      .replace(/និយាយខ្មែរ\s*•\s*Sub EN/g, 'Khmer Audio • EN Sub')
      .replace(/និយាយខ្មែរ\s*\/\s*Sub ខ្មែរ/g, 'Khmer Audio / Sub')
      .replace(/Sub ខ្មែរ\s*•\s*English/g, 'English • KH Sub')
      .replace(/ជប៉ុន\s*•\s*Sub ខ្មែរ/g, 'Japanese • KH Sub');
  }
  return String(langStr);
}

function getMovieTitle(movie) {
  return state.lang === 'en' ? (movie.titleEn || movie.titleKh) : (movie.titleKh || movie.titleEn);
}

function getMovieSubtitle(movie) {
  const main = String(getMovieTitle(movie) || '').trim();
  const sub = String(state.lang === 'en' ? (movie.titleKh || '') : (movie.titleEn || '')).trim();
  if (!sub || sub.toLowerCase() === main.toLowerCase()) return '';
  return sub;
}

function getMovieSynopsis(movie) {
  return state.lang === 'en' ? (movie.synopsisEn || movie.synopsisKh) : (movie.synopsisKh || movie.synopsisEn);
}

function getEpisodeTitle(ep, idx) {
  if (!ep) return `Episode ${idx + 1}`;
  return state.lang === 'en'
    ? (ep.title || ep.titleKh || `Episode ${idx + 1}`)
    : (ep.titleKh || ep.title || `ភាគទី ${idx + 1}`);
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function formatViews(num) {
  const n = Number(num) || 0;
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

function formatFileSize(bytes) {
  if (!bytes) return '';
  if (bytes >= 1024 * 1024 * 1024) return `${(bytes / (1024 ** 3)).toFixed(2)} GB`;
  return `${(bytes / (1024 ** 2)).toFixed(1)} MB`;
}

function formatDate(iso) {
  if (!iso) return state.lang === 'en' ? 'Just now' : 'ថ្មីៗនេះ';
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString(state.lang === 'en' ? 'en-US' : 'km-KH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 3000);
}

function showPlayerOsd(text) {
  if (!els.playerOsd) return;
  els.playerOsd.textContent = text;
  els.playerOsd.hidden = false;
  clearTimeout(state.osdTimer);
  state.osdTimer = setTimeout(() => {
    els.playerOsd.hidden = true;
  }, 750);
}

function getTypeLabel(type) {
  if (type === 'khmer-classic') return t('typeKhmerClassic');
  if (type === 'series') return t('typeSeries');
  if (type === 'anime') return t('typeAnime');
  return t('typeMovie');
}

function convertToEmbedIfNeeded(url) {
  if (!url) return { isEmbed: false, url: '' };
  try {
    const u = new URL(url, window.location.origin);
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return { isEmbed: true, url: `https://www.youtube.com/embed/${v}?autoplay=1&rel=0` };
      const shortMatch = /^\/(?:shorts|live)\/([^/?#]+)/.exec(u.pathname);
      if (shortMatch) return { isEmbed: true, url: `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1&rel=0` };
      if (u.pathname.startsWith('/embed/')) {
        if (!u.searchParams.has('autoplay')) u.searchParams.set('autoplay', '1');
        return { isEmbed: true, url: u.href };
      }
    }
    if (u.hostname === 'youtu.be') {
      const v = u.pathname.replace(/^\/+/, '').split('/')[0];
      if (v) return { isEmbed: true, url: `https://www.youtube.com/embed/${v}?autoplay=1&rel=0` };
    }
    if (u.hostname.includes('vimeo.com') && !u.pathname.includes('/video/')) {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      if (/^\d+$/.test(id)) return { isEmbed: true, url: `https://player.vimeo.com/video/${id}?autoplay=1` };
    }
    if (u.hostname.includes('drive.google.com')) {
      const fileMatch = /\/file\/d\/([^/]+)/.exec(u.pathname);
      const idParam = u.searchParams.get('id');
      const driveId = fileMatch?.[1] || idParam;
      if (driveId) return { isEmbed: true, url: `https://drive.google.com/file/d/${driveId}/preview` };
    }
    if (u.hostname.includes('dailymotion.com') && u.pathname.includes('/video/')) {
      const dmId = /\/video\/([^_/?#]+)/.exec(u.pathname)?.[1];
      if (dmId) return { isEmbed: true, url: `https://www.dailymotion.com/embed/video/${dmId}?autoplay=1` };
    }
    if (u.hostname === 'dai.ly') {
      const dmId = u.pathname.replace(/^\/+/, '').split('/')[0];
      if (dmId) return { isEmbed: true, url: `https://www.dailymotion.com/embed/video/${dmId}?autoplay=1` };
    }
    if (u.hostname.includes('ok.ru') && u.pathname.includes('/video/')) {
      const okId = /\/video\/(\d+)/.exec(u.pathname)?.[1];
      if (okId) return { isEmbed: true, url: `https://ok.ru/videoembed/${okId}?autoplay=1` };
    }
  } catch {
    // relative path or plain string
  }
  return { isEmbed: false, url };
}

function updateCarouselNavVisibility(rowEl, navEl) {
  if (!rowEl || !navEl) return;
  const hasOverflow = rowEl.scrollWidth > rowEl.clientWidth + 12;
  navEl.hidden = !hasOverflow;
}

// ==================== DATA & API ====================
async function loadData() {
  try {
    const [moviesRes, stateRes] = await Promise.all([
      fetch('/api/movies'),
      fetch('/api/state'),
    ]);
    const moviesData = await moviesRes.json();
    state.movies = moviesData.movies || [];
    state.isAdmin = Boolean(moviesData.isAdmin);
    state.vip = moviesData.vip || state.vip;
    state.runtime = moviesData.runtime || state.runtime;
    document.body.classList.toggle('is-admin', state.isAdmin);
    document.body.classList.toggle('is-vip', Boolean(state.vip?.active || state.isAdmin));
    updateVipNavUi();
    state.localVideos = moviesData.localVideos || [];
    state.localFolders = moviesData.localFolders || [];

    const serverState = await stateRes.json();
    const localStored = JSON.parse(localStorage.getItem('kinokh_state') || 'null');
    if (state.runtime.isCloudEphemeral) {
      // Keep each online visitor's Watchlist & Continue Watching isolated per browser
      state.userState = {
        watchlist: localStored?.watchlist || [],
        likes: localStored?.likes || [],
        history: localStored?.history || {},
      };
    } else {
      state.userState = {
        watchlist: serverState.watchlist?.length ? serverState.watchlist : (localStored?.watchlist || []),
        likes: serverState.likes?.length ? serverState.likes : (localStored?.likes || []),
        history: Object.keys(serverState.history || {}).length ? serverState.history : (localStored?.history || {}),
      };
    }
  } catch (err) {
    console.error('Failed to load API data:', err);
  }
}

let syncTimer = null;
function persistUserState() {
  localStorage.setItem('kinokh_state', JSON.stringify(state.userState));
  if (state.runtime.isCloudEphemeral) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch('/api/state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.userState),
    }).catch(() => {});
  }, 500);
}

// ==================== TRANSLATION ====================
function applyLanguage() {
  document.documentElement.lang = state.lang;
  const toggleLabel = state.lang === 'km' ? 'EN' : 'ខ្មែរ';
  els.langToggle.textContent = toggleLabel;
  if (els.watchLangToggle) els.watchLangToggle.textContent = toggleLabel;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key) node.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.getAttribute('data-i18n-placeholder');
    if (key) node.placeholder = t(key);
  });

  renderAll();
  if (state.currentMovie && !els.watchView.hidden) {
    renderWatchDetails();
    renderSubtitleOptions();
  }
}

function toggleLanguage() {
  state.lang = state.lang === 'km' ? 'en' : 'km';
  localStorage.setItem('kinokh_lang', state.lang);
  applyLanguage();
}

// ==================== HERO SLIDER ====================
function getFeaturedMovies() {
  const featured = state.movies.filter((m) => m.featured);
  return featured.length ? featured.slice(0, 6) : state.movies.slice(0, 5);
}

function setHeroBackdropSmooth(url) {
  if (!url || els.heroBackdrop.dataset.currentSrc === url) return;
  els.heroBackdrop.dataset.currentSrc = url;
  const loader = new Image();
  loader.onload = () => {
    if (els.heroBackdrop.dataset.currentSrc === url) {
      els.heroBackdrop.src = url;
    }
  };
  loader.onerror = () => {
    if (els.heroBackdrop.dataset.currentSrc === url) {
      els.heroBackdrop.src = url;
    }
  };
  loader.src = url;
}

function renderHero() {
  const list = getFeaturedMovies();
  if (!list.length) return;
  if (state.heroIndex >= list.length) state.heroIndex = 0;
  const movie = list[state.heroIndex];

  setHeroBackdropSmooth(movie.backdrop || movie.poster);

  const isSaved = state.userState.watchlist.includes(movie.id);
  const hist = state.userState.history?.[movie.id];
  const hasResume = hist && hist.time > 5 && (!hist.duration || hist.time < hist.duration - 10);

  els.heroBadges.innerHTML = `
    <span class="pill pill-accent">${movie.trendingRank ? `TOP #${movie.trendingRank}` : getTypeLabel(movie.type)}</span>
    <span class="pill pill-gold">${escapeHtml(localizeQuality(movie.quality))}</span>
    <span class="pill pill-glass">${movie.year}</span>
    <span class="pill pill-glass">${escapeHtml(localizeLanguage(movie.language))}</span>
  `;
  const heroTitleText = getMovieTitle(movie);
  const heroSubText = getMovieSubtitle(movie);
  els.heroTitle.textContent = heroTitleText;
  els.heroTitle.classList.toggle('is-long', heroTitleText.length > 28);
  els.heroSubtitleEn.textContent = heroSubText;
  els.heroSubtitleEn.hidden = !heroSubText;
  els.heroMeta.innerHTML = `
    <span class="rating-star">★ ${Number(movie.rating).toFixed(1)}</span>
    <span class="meta-dot"></span>
    <span>${escapeHtml(localizeDuration(movie.duration))}</span>
    <span class="meta-dot"></span>
    <span>${(movie.genres || []).map((g) => escapeHtml(translateGenre(g))).join(' • ')}</span>
  `;
  els.heroSynopsis.textContent = getMovieSynopsis(movie);
  els.heroPlayLabel.textContent = hasResume
    ? `${t('resumeWatching')} (${formatTime(hist.time)})`
    : t('watchNow');

  els.heroPlayBtn.onclick = () => openWatchView(movie, hist?.episodeIndex || 0);
  els.heroDetailBtn.onclick = () => openDetailModal(movie);
  els.heroWatchlistBtn.classList.toggle('is-active', isSaved);
  els.heroWatchlistBtn.innerHTML = isSaved
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>';
  els.heroWatchlistBtn.onclick = () => toggleWatchlist(movie.id);

  // Thumbnail Rail (reuse existing DOM nodes so thumbnails never blink on slide change)
  const listKey = list.map((item) => `${item.id}:${item.poster}`).join('|');
  if (els.heroThumbs) {
    if (els.heroThumbs.dataset.listKey !== listKey) {
      els.heroThumbs.dataset.listKey = listKey;
      els.heroThumbs.innerHTML = list
        .map(
          (item, i) => `
          <button class="hero-thumb-card ${i === state.heroIndex ? 'active' : ''}" data-hero-idx="${i}" title="${escapeHtml(getMovieTitle(item))}" aria-label="${escapeHtml(getMovieTitle(item))}">
            <img src="${escapeHtml(item.poster)}" alt="" />
          </button>
        `
        )
        .join('');

      els.heroThumbs.querySelectorAll('.hero-thumb-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.heroIndex = Number(btn.dataset.heroIdx);
          renderHero();
        });
      });
    } else {
      els.heroThumbs.querySelectorAll('.hero-thumb-card').forEach((btn, i) => {
        btn.classList.toggle('active', i === state.heroIndex);
      });
    }
  }

  // Dots (reuse existing DOM nodes)
  if (els.heroDots.dataset.listKey !== listKey) {
    els.heroDots.dataset.listKey = listKey;
    els.heroDots.innerHTML = list
      .map(
        (_, i) =>
          `<button class="hero-dot ${i === state.heroIndex ? 'active' : ''}" data-hero-idx="${i}" aria-label="Slide ${i + 1}"></button>`
      )
      .join('');

    els.heroDots.querySelectorAll('.hero-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroIndex = Number(btn.dataset.heroIdx);
        renderHero();
      });
    });
  } else {
    els.heroDots.querySelectorAll('.hero-dot').forEach((btn, i) => {
      btn.classList.toggle('active', i === state.heroIndex);
    });
  }
}

function resetHeroAutoplay() {
  // Keep Hero banner calm & steady (no automatic flashing/jumping); users switch slides manually via arrows/thumbs
  clearInterval(state.heroTimer);
  state.heroTimer = null;
}

function isMovieCompleted(movie) {
  if (!movie) return false;
  if (movie.completed) return true;
  if (movie.episodes?.length) {
    return movie.episodes.some((ep) => ep.isFinale);
  }
  return movie.type === 'movie' || movie.type === 'khmer-classic';
}

// ==================== MOVIE CARD BUILDER ====================
function createMovieCard(movie, options = {}) {
  const { progressPct = 0, continueLabel = '', compactClass = '', directWatchOnClick = false } = options;
  const isSaved = state.userState.watchlist.includes(movie.id);
  const localizedGenres = (movie.genres || []).map(translateGenre).join(', ');
  const epCount = movie.episodes?.length || 0;
  const completed = isMovieCompleted(movie);
  const bottomBadgeText = epCount > 0
    ? `${epCount} ${t('episodesWord')}${completed ? ` • ${t('completedShort')}` : ''}`
    : localizeDuration(movie.duration || '');

  const card = document.createElement('article');
  card.className = `movie-card ${compactClass}`.trim();
  card.innerHTML = `
    <div class="card-media">
      <img src="${escapeHtml(movie.poster)}" alt="${escapeHtml(getMovieTitle(movie))}" loading="lazy" />
      <div class="card-media-grad"></div>
      <div class="card-top-badges">
        <span class="quality-tag">${escapeHtml(localizeQuality(movie.quality || 'HD'))}</span>
        <span class="rating-badge">★ ${Number(movie.rating || 8.5).toFixed(1)}</span>
      </div>
      ${
        bottomBadgeText && progressPct <= 0
          ? `<span class="card-bottom-badge ${completed && epCount > 0 ? 'is-done' : ''}">${escapeHtml(bottomBadgeText)}</span>`
          : ''
      }
      <div class="card-hover-actions">
        <button type="button" class="play-circle" title="${escapeHtml(t('watchNow'))}" aria-label="${escapeHtml(t('watchNow'))}">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button type="button" class="info-circle" title="${escapeHtml(t('moreInfo'))}" aria-label="${escapeHtml(t('moreInfo'))}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
        </button>
      </div>
      ${
        progressPct > 0
          ? `<div class="card-progress-bar"><div class="card-progress-fill" style="width:${Math.min(100, progressPct)}%"></div></div>`
          : ''
      }
    </div>
    <div class="card-body">
      <div class="card-title-row">
        <h3 class="card-title" title="${escapeHtml(getMovieTitle(movie))}">${escapeHtml(getMovieTitle(movie))}</h3>
        <button type="button" class="card-save-btn ${isSaved ? 'saved' : ''}" title="${escapeHtml(t('navWatchlist'))}" aria-label="Save to watchlist">
          <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
          </svg>
        </button>
      </div>
      <div class="card-subtitle">${escapeHtml(continueLabel || getMovieSubtitle(movie) || localizedGenres)}</div>
      <div class="card-footer-meta">
        <span>${movie.year} • ${escapeHtml(localizeDuration(movie.duration))}</span>
        <span class="type-tag">${getTypeLabel(movie.type)}${epCount ? ` (${epCount})` : ''}</span>
      </div>
    </div>
  `;

  card.querySelector('.card-save-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  });

  card.querySelector('.play-circle').addEventListener('click', (e) => {
    e.stopPropagation();
    openWatchView(movie, options.episodeIndex || 0);
  });

  card.querySelector('.info-circle').addEventListener('click', (e) => {
    e.stopPropagation();
    openDetailModal(movie);
  });

  card.addEventListener('click', () => {
    if (progressPct > 0 || directWatchOnClick) {
      openWatchView(movie, options.episodeIndex || 0);
    } else {
      openDetailModal(movie);
    }
  });

  return card;
}

// ==================== RENDER CATALOG SECTIONS ====================
function renderContinueWatching() {
  const entries = Object.entries(state.userState.history || {})
    .map(([id, info]) => ({ movie: state.movies.find((m) => m.id === id), info }))
    .filter((item) => item.movie && item.info.time > 3)
    .sort((a, b) => (b.info.updatedAt || 0) - (a.info.updatedAt || 0));

  const showInHome = state.activeView === 'home' && !state.searchQuery;
  els.continueSection.hidden = !showInHome || entries.length === 0;
  if (els.continueSection.hidden) return;

  els.continueRow.innerHTML = '';
  for (const { movie, info } of entries) {
    const pct = info.duration > 0 ? Math.round((info.time / info.duration) * 100) : 12;
    const epTag = movie.episodes?.length ? `EP ${(info.episodeIndex || 0) + 1} • ` : '';
    const card = createMovieCard(movie, {
      progressPct: pct,
      continueLabel: `${epTag}${formatTime(info.time)} / ${formatTime(info.duration)}`,
      compactClass: 'continue-card',
      episodeIndex: info.episodeIndex || 0,
    });
    els.continueRow.appendChild(card);
  }

  requestAnimationFrame(() => updateCarouselNavVisibility(els.continueRow, els.continueNavBtns));
}

function renderKhmerClassics() {
  const classics = state.movies.filter((m) => m.type === 'khmer-classic');
  const show = state.activeView === 'home' && !state.searchQuery && classics.length > 0;
  els.khmerClassicSection.hidden = !show;
  if (!show) return;

  els.khmerClassicRow.innerHTML = '';
  classics.forEach((movie) => {
    els.khmerClassicRow.appendChild(createMovieCard(movie));
  });
}

function renderTrending() {
  const show = state.activeView === 'home' && !state.searchQuery && state.movies.length > 0;
  els.trendingSection.hidden = !show;
  if (!show) return;

  const ranked = [...state.movies]
    .sort((a, b) => (a.trendingRank || 999) - (b.trendingRank || 999) || (b.views || 0) - (a.views || 0))
    .slice(0, 8);

  els.trendingRow.innerHTML = '';
  ranked.forEach((movie, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'trending-card';
    wrap.dataset.rank = String(idx + 1);
    const num = document.createElement('span');
    num.className = 'trending-rank';
    num.textContent = String(idx + 1);
    const card = createMovieCard(movie);
    wrap.appendChild(num);
    wrap.appendChild(card);
    els.trendingRow.appendChild(wrap);
  });

  requestAnimationFrame(() => updateCarouselNavVisibility(els.trendingRow, els.trendingNavBtns));
}

function renderGenrePills() {
  const genresSet = new Set();
  state.movies.forEach((m) => (m.genres || []).forEach((g) => genresSet.add(g)));
  const genres = ['ALL', ...Array.from(genresSet)];

  els.genrePills.innerHTML = genres
    .map(
      (g) => `
      <button class="genre-pill ${state.activeGenre === g ? 'active' : ''}" data-genre="${escapeHtml(g)}">
        ${g === 'ALL' ? t('allGenres') : escapeHtml(translateGenre(g))}
      </button>
    `
    )
    .join('');

  els.genrePills.querySelectorAll('.genre-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeGenre = btn.dataset.genre;
      state.currentPage = 1;
      renderGenrePills();
      renderCatalogGrid();
    });
  });
}

function renderYearFilter() {
  if (!els.yearFilterSelect) return;
  const years = Array.from(
    new Set(state.movies.map((m) => Number(m.year)).filter((y) => y >= 1950 && y <= 2035))
  ).sort((a, b) => b - a);

  const currentVal = state.activeYear;
  els.yearFilterSelect.innerHTML = `
    <option value="ALL">${escapeHtml(t('allYears'))}</option>
    ${years.map((y) => `<option value="${y}">${y}</option>`).join('')}
  `;
  els.yearFilterSelect.value = years.includes(Number(currentVal)) ? String(currentVal) : 'ALL';
  if (els.yearFilterSelect.value === 'ALL') state.activeYear = 'ALL';
}

function renderPagination(totalItems, totalPages, startIdx, endIdx) {
  if (!els.catalogPagination || !els.paginationControls) return;
  if (totalPages <= 1) {
    els.catalogPagination.hidden = true;
    return;
  }

  els.catalogPagination.hidden = false;
  els.paginationInfo.textContent =
    state.lang === 'en'
      ? `Showing ${startIdx + 1}–${endIdx} of ${totalItems} titles`
      : `បង្ហាញ ${startIdx + 1}–${endIdx} ក្នុងចំណោម ${totalItems} រឿង`;

  const p = state.currentPage;
  const pages = [];
  const addPage = (n) => {
    if (!pages.includes(n)) pages.push(n);
  };
  addPage(1);
  for (let i = Math.max(2, p - 1); i <= Math.min(totalPages - 1, p + 1); i++) addPage(i);
  if (totalPages > 1) addPage(totalPages);
  pages.sort((a, b) => a - b);

  let html = `<button type="button" class="page-btn" data-page="${p - 1}" ${p <= 1 ? 'disabled' : ''}>${escapeHtml(t('prevPage'))}</button>`;
  let prev = 0;
  for (const num of pages) {
    if (prev && num - prev > 1) {
      html += `<span class="page-ellipsis">…</span>`;
    }
    html += `<button type="button" class="page-btn ${num === p ? 'active' : ''}" data-page="${num}">${num}</button>`;
    prev = num;
  }
  html += `<button type="button" class="page-btn" data-page="${p + 1}" ${p >= totalPages ? 'disabled' : ''}>${escapeHtml(t('nextPage'))}</button>`;

  els.paginationControls.innerHTML = html;
  els.paginationControls.querySelectorAll('.page-btn[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetPage = Number(btn.dataset.page);
      if (targetPage >= 1 && targetPage <= totalPages && targetPage !== state.currentPage) {
        state.currentPage = targetPage;
        renderCatalogGrid();
        els.browseSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function renderCatalogGrid() {
  const isLocalOnly = state.activeView === 'local';
  const isCatalogEmpty = state.movies.length === 0;

  if (els.welcomeEmptyHero) {
    els.welcomeEmptyHero.hidden = isLocalOnly || !isCatalogEmpty;
    if (!els.welcomeEmptyHero.hidden && els.welcomeLocalBtn) {
      const totalLocal = state.localVideos.length + state.localFolders.length;
      els.welcomeLocalBtn.hidden = totalLocal === 0;
      els.welcomeLocalBtnText.textContent =
        state.lang === 'en'
          ? `Local Library (${totalLocal} ready)`
          : `បណ្ណាល័យក្នុងម៉ាស៊ីន (${totalLocal} ធាតុ)`;
    }
  }

  els.heroSection.hidden = state.activeView !== 'home' || Boolean(state.searchQuery) || isCatalogEmpty;
  els.browseSection.hidden = isLocalOnly || isCatalogEmpty;
  els.localVideosSection.hidden = !isLocalOnly;

  if (isLocalOnly) {
    renderLocalVideos();
    return;
  }

  if (isCatalogEmpty) {
    return;
  }

  let filtered = [...state.movies];

  if (state.activeView === 'khmer-classic') {
    filtered = filtered.filter((m) => m.type === 'khmer-classic');
    els.browseTitleText.textContent = t('khmerClassicTitle');
  } else if (state.activeView === 'movie') {
    filtered = filtered.filter((m) => m.type === 'movie');
    els.browseTitleText.textContent = t('navMovies');
  } else if (state.activeView === 'series') {
    filtered = filtered.filter((m) => m.type === 'series');
    els.browseTitleText.textContent = t('navSeries');
  } else if (state.activeView === 'anime') {
    filtered = filtered.filter((m) => m.type === 'anime');
    els.browseTitleText.textContent = t('navAnime');
  } else if (state.activeView === 'watchlist') {
    filtered = filtered.filter((m) => state.userState.watchlist.includes(m.id));
    els.browseTitleText.textContent = t('navWatchlist');
  } else {
    els.browseTitleText.textContent = state.searchQuery
      ? `"${state.searchQuery}"`
      : t('allCatalog');
  }

  if (state.activeGenre !== 'ALL') {
    filtered = filtered.filter((m) => (m.genres || []).includes(state.activeGenre));
  }

  if (state.activeYear !== 'ALL') {
    filtered = filtered.filter((m) => String(m.year) === String(state.activeYear));
  }

  if (state.activeStatus === 'completed') {
    filtered = filtered.filter((m) => isMovieCompleted(m));
  } else if (state.activeStatus === 'ongoing') {
    filtered = filtered.filter((m) => !isMovieCompleted(m));
  }

  if (state.searchQuery.trim()) {
    const q = state.searchQuery.trim().toLowerCase();
    filtered = filtered.filter((m) => {
      const hay = [
        m.titleKh,
        m.titleEn,
        m.director,
        String(m.year || ''),
        ...(m.genres || []),
        ...(m.genres || []).map((g) => GENRE_EN[g] || ''),
        ...(m.cast || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  if (state.sortBy === 'newest') {
    filtered.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  } else if (state.sortBy === 'rating') {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (state.sortBy === 'year') {
    filtered.sort((a, b) => (b.year || 0) - (a.year || 0));
  } else if (state.sortBy === 'views') {
    filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
  } else if (state.sortBy === 'title') {
    filtered.sort((a, b) => getMovieTitle(a).localeCompare(getMovieTitle(b), undefined, { sensitivity: 'base' }));
  } else {
    filtered.sort(
      (a, b) =>
        Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
        (a.trendingRank || 999) - (b.trendingRank || 999) ||
        new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  els.resultCount.textContent = String(filtered.length);
  els.movieGrid.innerHTML = '';

  if (filtered.length === 0) {
    els.emptyState.hidden = false;
    if (els.catalogPagination) els.catalogPagination.hidden = true;
  } else {
    els.emptyState.hidden = true;
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    if (state.currentPage < 1) state.currentPage = 1;
    const startIdx = (state.currentPage - 1) * state.pageSize;
    const endIdx = Math.min(filtered.length, startIdx + state.pageSize);
    const pageItems = filtered.slice(startIdx, endIdx);

    const frag = document.createDocumentFragment();
    pageItems.forEach((movie) => frag.appendChild(createMovieCard(movie)));
    els.movieGrid.appendChild(frag);
    renderPagination(filtered.length, totalPages, startIdx, endIdx);
  }
}

function renderLocalVideos() {
  // 1. Render detected series folders inside e:\server\videos\<folder>
  if (els.localFoldersWrap && els.localFoldersGrid) {
    els.localFoldersGrid.innerHTML = '';
    els.localFoldersWrap.hidden = state.localFolders.length === 0;
    state.localFolders.forEach((folder) => {
      const pseudoSeries = {
        id: `local-folder-${folder.folderName}`,
        titleKh: folder.folderName.replace(/[-_]+/g, ' '),
        titleEn: `${folder.episodeCount} ${t('episodesWord')} • ${formatFileSize(folder.totalSize)}`,
        type: 'series',
        year: new Date().getFullYear(),
        rating: 9.0,
        duration: `${folder.episodeCount} ភាគ`,
        quality: 'LOCAL FOLDER',
        language: 'Local Series',
        genres: ['រឿងភាគ'],
        poster: folder.posterUrl || '/assets/posters/angkor-shadow.jpg',
        backdrop: folder.posterUrl || '/assets/posters/angkor-shadow.jpg',
        videoUrl: folder.episodes[0]?.url || '',
        episodes: folder.episodes.map((ep, i) => ({
          number: i + 1,
          titleKh: `ភាគទី ${i + 1}`,
          title: `Episode ${i + 1}`,
          videoUrl: ep.url,
        })),
        subtitles: [],
        comments: [],
      };
      const card = createMovieCard(pseudoSeries, { directWatchOnClick: true });
      const importBtn = document.createElement('button');
      importBtn.type = 'button';
      importBtn.className = 'local-card-publish-btn';
      importBtn.textContent = `${t('importWholeFolder')} (${folder.episodeCount} ${t('episodesWord')})`;
      importBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        importBtn.disabled = true;
        try {
          const res = await fetch('/api/import-folder', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ folderName: folder.folderName, markFinale: true }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Import failed');
          await loadData();
          setActiveView('home');
          showToast(t('toastMovieAdded'));
          if (data.movie) openWatchView(data.movie, 0);
        } catch (err) {
          showToast(`Error: ${err.message}`);
          importBtn.disabled = false;
        }
      });
      card.querySelector('.card-body')?.appendChild(importBtn);
      els.localFoldersGrid.appendChild(card);
    });
  }

  els.localVideosGrid.innerHTML = '';
  if (!state.localVideos.length && !state.localFolders.length) {
    els.localVideosGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1">
        <div class="empty-icon">📁</div>
        <h3>${state.lang === 'en' ? 'No local videos yet' : 'មិនទាន់មានវីដេអូក្នុងបណ្ណាល័យទេ'}</h3>
        <p>${t('localFolderHint')}</p>
        <button class="btn btn-primary" onclick="document.getElementById('openUploadBtn').click()">${t('addMovie')}</button>
      </div>
    `;
    return;
  }

  state.localVideos.forEach((vid) => {
    // Match curated movie metadata & poster if this local file is already in catalog!
    const matched = state.movies.find(
      (m) => m.videoUrl === vid.url || decodeURIComponent(m.videoUrl || '') === decodeURIComponent(vid.url)
    );
    if (matched) {
      const card = createMovieCard(matched, {
        continueLabel: `${vid.filename} • ${formatFileSize(vid.size)}`,
      });
      els.localVideosGrid.appendChild(card);
      return;
    }

    const cleanName = vid.filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
    const pseudoMovie = {
      id: `local-${vid.filename}`,
      titleKh: cleanName,
      titleEn: vid.filename,
      type: 'movie',
      year: new Date(vid.modifiedAt).getFullYear(),
      rating: 9.0,
      duration: formatFileSize(vid.size),
      quality: 'LOCAL HD',
      language: 'Local File',
      genres: ['Local Video'],
      director: 'Local Library',
      cast: [],
      synopsisKh: `ឯកសារវីដេអូក្នុងម៉ាស៊ីន៖ ${vid.filename} (${formatFileSize(vid.size)})`,
      synopsisEn: `Local video file: ${vid.filename} (${formatFileSize(vid.size)})`,
      poster: '/assets/posters/angkor-shadow.jpg',
      backdrop: '/assets/posters/angkor-shadow.jpg',
      videoUrl: vid.url,
      episodes: [],
      subtitles: [],
      comments: [],
    };
    const card = createMovieCard(pseudoMovie, { directWatchOnClick: true });
    const pubBtn = document.createElement('button');
    pubBtn.type = 'button';
    pubBtn.className = 'local-card-publish-btn';
    pubBtn.textContent = t('publishToCatalog');
    pubBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openUploadModalWithLocalVideo(vid, cleanName);
    });
    card.querySelector('.card-body')?.appendChild(pubBtn);
    els.localVideosGrid.appendChild(card);
  });
}

function updateWatchlistBadge() {
  const count = state.userState.watchlist.length;
  els.watchlistBadge.textContent = String(count);
  if (els.mobileWatchlistBadge) {
    els.mobileWatchlistBadge.textContent = String(count);
    els.mobileWatchlistBadge.hidden = count === 0;
  }
}

function isEpisodeLocked(movie, epIndex) {
  if (!movie || !movie.episodes || !movie.episodes.length) return false;
  if (state.isAdmin || state.vip?.active) return false;
  const ep = movie.episodes[epIndex];
  const freeCount = Number.isFinite(Number(state.vip?.freeEpisodes)) ? Number(state.vip.freeEpisodes) : 2;
  return Boolean(ep?.locked || epIndex >= freeCount);
}

function getEpisodeAccessBadge(epIndex, isLocked) {
  const freeCount = Number.isFinite(Number(state.vip?.freeEpisodes)) ? Number(state.vip.freeEpisodes) : 2;
  if (epIndex < freeCount) {
    return '<span class="ep-badge-free">FREE</span>';
  }
  return isLocked
    ? '<span class="ep-badge-vip">🔒 VIP</span>'
    : '<span class="ep-badge-vip">👑 VIP</span>';
}

function updateVipNavUi() {
  if (!els.openVipBtn || !els.navVipLabel) return;
  const active = Boolean(state.vip?.active && !state.isAdmin);
  els.openVipBtn.hidden = state.isAdmin;
  els.openVipBtn.classList.toggle('is-vip-active', active);
  els.navVipLabel.textContent = active ? t('vipActiveBtn') : t('vipBtn');
}

function renderAll() {
  updateWatchlistBadge();
  updateVipNavUi();
  renderHero(false);
  renderContinueWatching();
  renderKhmerClassics();
  renderTrending();
  renderYearFilter();
  renderGenrePills();
  renderCatalogGrid();
}

function toggleWatchlist(movieId) {
  const idx = state.userState.watchlist.indexOf(movieId);
  if (idx === -1) {
    state.userState.watchlist.push(movieId);
    showToast(t('toastAddedList'));
  } else {
    state.userState.watchlist.splice(idx, 1);
    showToast(t('toastRemovedList'));
  }
  persistUserState();
  renderAll();
  if (state.currentMovie?.id === movieId && !els.watchView.hidden) {
    updateWatchSaveButton();
  }
}

// ==================== DETAIL MODAL ====================
function openDetailModal(movie) {
  state.deleteConfirmArmed = false;
  els.detailBackdrop.src = movie.backdrop || movie.poster;
  els.detailBadges.innerHTML = `
    <span class="pill pill-accent">${getTypeLabel(movie.type)}</span>
    <span class="pill pill-gold">${escapeHtml(localizeQuality(movie.quality))}</span>
    <span class="pill pill-glass">★ ${Number(movie.rating).toFixed(1)}</span>
    <span class="pill pill-glass">${movie.year}</span>
  `;
  const detailSubText = getMovieSubtitle(movie);
  els.detailTitle.textContent = getMovieTitle(movie);
  els.detailEnTitle.textContent = detailSubText;
  els.detailEnTitle.hidden = !detailSubText;
  els.detailSynopsis.textContent = getMovieSynopsis(movie);

  const hist = state.userState.history?.[movie.id];
  const hasResume = hist && hist.time > 5 && (!hist.duration || hist.time < hist.duration - 10);
  els.detailPlayLabel.textContent = hasResume
    ? `${t('resumeWatching')} (${formatTime(hist.time)})`
    : t('watchNow');

  const isSaved = state.userState.watchlist.includes(movie.id);
  els.detailWatchlistBtn.textContent = isSaved ? `✓ ${t('savedList')}` : `+ ${t('navWatchlist')}`;
  els.detailWatchlistBtn.classList.toggle('is-active', isSaved);
  els.detailWatchlistBtn.onclick = () => {
    toggleWatchlist(movie.id);
    const nowSaved = state.userState.watchlist.includes(movie.id);
    els.detailWatchlistBtn.textContent = nowSaved ? `✓ ${t('savedList')}` : `+ ${t('navWatchlist')}`;
    els.detailWatchlistBtn.classList.toggle('is-active', nowSaved);
  };

  els.detailPlayBtn.onclick = () => {
    closeDetailModal();
    openWatchView(movie, hist?.episodeIndex || 0);
  };

  els.detailShareBtn.onclick = async () => {
    const shareUrl = `${window.location.origin}/watch/${encodeURIComponent(movie.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t('toastLinkCopied'));
    } catch {
      showToast(shareUrl);
    }
  };

  els.detailAddEpisodeBtn.hidden = movie.id.startsWith('local-');
  els.detailAddEpisodeBtn.onclick = () => {
    closeDetailModal();
    openEpisodeModal(movie);
  };

  if (els.detailEditBtn) {
    els.detailEditBtn.hidden = movie.id.startsWith('local-');
    els.detailEditBtn.onclick = () => {
      closeDetailModal();
      openEditMovieModal(movie);
    };
  }

  els.detailDeleteBtn.hidden = !movie.custom;
  els.detailDeleteBtn.textContent = t('deleteMovie');
  els.detailDeleteBtn.onclick = async () => {
    if (!state.deleteConfirmArmed) {
      state.deleteConfirmArmed = true;
      els.detailDeleteBtn.textContent = t('confirmDelete');
      return;
    }
    await fetch(`/api/movies/${encodeURIComponent(movie.id)}`, { method: 'DELETE' });
    state.movies = state.movies.filter((m) => m.id !== movie.id);
    closeDetailModal();
    renderAll();
    showToast(t('toastMovieDeleted'));
  };

  els.detailSpecs.innerHTML = `
    <div><strong>${t('directorLabel')}:</strong> ${escapeHtml(movie.director || '-')}</div>
    <div><strong>${t('castLabel')}:</strong> ${(movie.cast || []).map(escapeHtml).join(', ') || '-'}</div>
    <div><strong>${t('languageLabel')}:</strong> ${escapeHtml(localizeLanguage(movie.language || '-'))}</div>
    <div><strong>${t('fieldDuration')}:</strong> ${escapeHtml(localizeDuration(movie.duration || '-'))}</div>
    <div><strong>${t('viewsLabel')}:</strong> ${formatViews(movie.views)}</div>
    <div><strong>${t('genresLabel')}:</strong> ${(movie.genres || []).map((g) => escapeHtml(translateGenre(g))).join(', ')}</div>
  `;

  if (movie.episodes && movie.episodes.length > 0) {
    els.detailEpisodesWrap.hidden = false;
    els.detailEpisodesList.innerHTML = movie.episodes
      .map((ep, i) => {
        const locked = isEpisodeLocked(movie, i);
        return `
        <button class="ep-btn ${locked ? 'is-locked' : ''}" data-ep-idx="${i}">
          <span class="ep-tag-row">
            <span class="ep-num">EP ${ep.number || i + 1} • ${escapeHtml(ep.duration || '30m')}${ep.isFinale ? ` • ${escapeHtml(t('finaleTag'))}` : ''}</span>
            ${getEpisodeAccessBadge(i, locked)}
          </span>
          <span class="ep-name">${escapeHtml(getEpisodeTitle(ep, i))}</span>
        </button>
      `;
      })
      .join('');
    els.detailEpisodesList.querySelectorAll('.ep-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.epIdx);
        closeDetailModal();
        if (isEpisodeLocked(movie, idx)) {
          openWatchView(movie, idx);
          openVipModal();
        } else {
          openWatchView(movie, idx);
        }
      });
    });
  } else {
    els.detailEpisodesWrap.hidden = true;
  }

  els.detailModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDetailModal() {
  els.detailModal.hidden = true;
  document.body.style.overflow = '';
  state.deleteConfirmArmed = false;
}

// ==================== WEB VTT SUBTITLE PARSER (FIXED!) ====================
function parseVttTime(str) {
  const clean = String(str || '').trim().replace(',', '.');
  if (!clean) return 0;
  const parts = clean.split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] || 0;
}

function parseVtt(text) {
  const cues = [];
  const blocks = String(text || '').replace(/\r/g, '').split(/\n\n+/);
  for (const block of blocks) {
    const lines = block.trim().split('\n');
    const timeLineIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeLineIdx === -1) continue;
    const [rawStart, rawEnd] = lines[timeLineIdx].split('-->');
    const start = parseVttTime(rawStart);
    const end = parseVttTime(String(rawEnd || '').trim().split(/\s+/)[0]);
    const cueText = lines
      .slice(timeLineIdx + 1)
      .join('\n')
      .replace(/<[^>]+>/g, '')
      .trim();
    if (cueText && end > start) {
      cues.push({ start, end, text: cueText });
    }
  }
  return cues;
}

function applySubtitleSize(size) {
  state.subSize = ['sm', 'md', 'lg'].includes(size) ? size : 'md';
  localStorage.setItem('kinokh_sub_size', state.subSize);
  els.customSubtitleBox.classList.remove('sub-size-sm', 'sub-size-md', 'sub-size-lg');
  els.customSubtitleBox.classList.add(`sub-size-${state.subSize}`);
  els.subSizePicker?.querySelectorAll('.sub-size-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.subSize === state.subSize);
  });
}

function getActiveSubtitles() {
  const movie = state.currentMovie;
  if (!movie) return [];
  const ep = movie.episodes?.[state.currentEpisodeIndex];
  if (ep?.subtitles && ep.subtitles.length > 0) return ep.subtitles;
  return movie.subtitles || [];
}

async function loadSubtitleTrack(lang) {
  state.activeSubtitleLang = lang;
  state.parsedCues = [];
  els.customSubtitleBox.hidden = true;
  els.customSubtitleBox.textContent = '';

  const movie = state.currentMovie;
  if (!movie || lang === 'off') {
    els.subtitleBtn.classList.remove('active');
    renderSubtitleOptions();
    return;
  }

  const sub = getActiveSubtitles().find((s) => s.lang === lang);
  if (!sub || !sub.src) {
    els.subtitleBtn.classList.remove('active');
    renderSubtitleOptions();
    return;
  }

  try {
    const res = await fetch(sub.src);
    if (res.ok) {
      const vttText = await res.text();
      state.parsedCues = parseVtt(vttText);
      els.subtitleBtn.classList.add('active');
      // Immediately render active cue at current playback time (even if paused)
      updateActiveSubtitleCue(els.videoPlayer.currentTime || 0);
    }
  } catch {
    state.parsedCues = [];
  }
  renderSubtitleOptions();
}

function renderSubtitleOptions() {
  const subs = getActiveSubtitles();
  const items = [
    { lang: 'off', label: t('subOff') },
    ...subs.map((s) => ({ lang: s.lang, label: s.label })),
  ];
  els.subtitleOptions.innerHTML = items
    .map(
      (item) => `
      <button class="popover-item ${state.activeSubtitleLang === item.lang ? 'active' : ''}" data-sub-lang="${item.lang}">
        <span>${escapeHtml(item.label)}</span>
        ${state.activeSubtitleLang === item.lang ? '<span>✓</span>' : ''}
      </button>
    `
    )
    .join('');

  els.subtitleOptions.querySelectorAll('.popover-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      loadSubtitleTrack(btn.dataset.subLang);
      els.subtitleMenu.hidden = true;
      showPlayerOsd(btn.dataset.subLang === 'off' ? 'CC Off' : `CC: ${btn.dataset.subLang.toUpperCase()}`);
    });
  });
}

function updateActiveSubtitleCue(currentTime) {
  if (state.activeSubtitleLang === 'off' || !state.parsedCues.length || els.videoPlayer.hidden) {
    els.customSubtitleBox.hidden = true;
    return;
  }
  const cue = state.parsedCues.find((c) => currentTime >= c.start && currentTime <= c.end);
  if (cue) {
    els.customSubtitleBox.textContent = cue.text;
    els.customSubtitleBox.hidden = false;
  } else {
    els.customSubtitleBox.hidden = true;
  }
}

// ==================== WATCH VIEW & CUSTOM CINEMA PLAYER ====================
function buildServersList(movie, epIndex) {
  const ep = movie.episodes?.[epIndex];
  const servers = [];

  const primaryUrl = ep?.videoUrl || movie.videoUrl;
  const backupUrl = ep?.backupUrl || movie.backupUrl;
  const embedUrl = ep?.embedUrl || movie.embedUrl;
  const isCloud = Boolean(state.runtime?.isCloudEphemeral);
  const primaryIsLocalOnly = String(primaryUrl || '').startsWith('/videos/');

  // On cloud (Render), prioritize cloud/YouTube embed streams over missing local /videos/ files
  if (isCloud && primaryIsLocalOnly && embedUrl) {
    const check = convertToEmbedIfNeeded(embedUrl);
    servers.push({
      label: `Server 1 • ${localizeQuality(movie.quality || 'FHD')} HD`,
      url: check.url,
      isEmbed: true,
    });
    if (backupUrl && !String(backupUrl).startsWith('/videos/')) {
      const bCheck = convertToEmbedIfNeeded(backupUrl);
      servers.push({
        label: 'Server 2 • Backup HD',
        url: bCheck.url,
        isEmbed: bCheck.isEmbed,
      });
    }
    return servers;
  }

  if (primaryUrl) {
    const check = convertToEmbedIfNeeded(primaryUrl);
    servers.push({
      label: check.isEmbed ? `Server 1 • ${localizeQuality(movie.quality || 'FHD')} Stream` : `Server 1 • ${localizeQuality(movie.quality || 'FHD')}`,
      url: check.url,
      isEmbed: check.isEmbed,
    });
  }
  if (backupUrl) {
    const check = convertToEmbedIfNeeded(backupUrl);
    servers.push({
      label: check.isEmbed ? 'Server 2 • Cloud Stream' : 'Server 2 • HD Fast',
      url: check.url,
      isEmbed: check.isEmbed,
    });
  }
  if (embedUrl) {
    const check = convertToEmbedIfNeeded(embedUrl);
    servers.push({
      label: servers.length === 0 ? `Server 1 • ${localizeQuality(movie.quality || 'FHD')} HD` : `Server ${servers.length + 1} • Cloud HD`,
      url: check.url,
      isEmbed: true,
    });
  }

  return servers;
}

function openWatchView(movie, episodeIndex = 0) {
  state.currentMovie = movie;
  state.currentEpisodeIndex = episodeIndex;
  state.episodeRangePage = Math.floor(episodeIndex / 20);
  state.currentServerIndex = 0;

  els.catalogView.hidden = true;
  els.watchView.hidden = false;
  document.body.classList.add('watching');
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (!movie.id.startsWith('local-')) {
    fetch(`/api/movies/${encodeURIComponent(movie.id)}/view`, { method: 'POST' })
      .then((r) => r.json())
      .then((d) => {
        if (d.views) movie.views = d.views;
      })
      .catch(() => {});
  }

  renderWatchDetails();
  loadCurrentSource(true);

  const defaultSub = (movie.subtitles || []).some((s) => s.lang === state.lang)
    ? state.lang
    : movie.subtitles?.[0]?.lang || 'off';
  loadSubtitleTrack(defaultSub);

  document.title = `${getMovieTitle(movie)} — KinoKH`;
  history.replaceState(null, '', `/watch/${encodeURIComponent(movie.id)}`);
}

function exitWatchView() {
  clearInterval(state.nextEpInterval);
  els.nextEpOverlay.hidden = true;
  els.videoPlayer.pause();
  els.videoPlayer.removeAttribute('src');
  els.videoPlayer.load();
  els.embedPlayer.src = 'about:blank';
  els.embedPlayer.hidden = true;
  els.customSubtitleBox.hidden = true;

  document.body.classList.remove('watching', 'lights-out');
  els.lightsOutBtn.querySelector('span').textContent = t('lightsOut');
  els.watchView.hidden = true;
  els.catalogView.hidden = false;
  document.title = 'KinoKH — រោងកុនអនឡាញពេញអេក្រង់ | Watch Movies & Series HD & 2K';
  history.replaceState(null, '', '/');
  renderContinueWatching();
  renderHero(false);
}

function loadCurrentSource(resumeFromHistory = false) {
  const movie = state.currentMovie;
  if (!movie) return;

  clearInterval(state.nextEpInterval);
  els.nextEpOverlay.hidden = true;
  els.playerFallbackBanner.hidden = true;

  // Enforce VIP Lock on Episodes 3+ (index >= freeEpisodes) for non-VIP visitors
  if (isEpisodeLocked(movie, state.currentEpisodeIndex)) {
    els.videoPlayer.pause();
    els.videoPlayer.removeAttribute('src');
    els.videoPlayer.load();
    els.videoPlayer.hidden = true;
    els.embedPlayer.src = 'about:blank';
    els.embedPlayer.hidden = true;
    els.playerControls.hidden = true;
    els.centerPlayBtn.hidden = true;
    els.customSubtitleBox.hidden = true;
    els.serverPills.innerHTML = '';
    if (els.vipPlayerLock) {
      const epNum = movie.episodes?.[state.currentEpisodeIndex]?.number || state.currentEpisodeIndex + 1;
      const freeCount = state.vip?.freeEpisodes ?? 2;
      els.vipLockHeading.textContent =
        state.lang === 'en'
          ? `Episode ${epNum} Requires VIP Membership`
          : `ភាគទី ${epNum} — សម្រាប់សមាជិក VIP ប៉ុណ្ណោះ!`;
      els.vipLockDesc.textContent =
        state.lang === 'en'
          ? `Episodes 1–${freeCount} are FREE. Upgrade to VIP or enter your VIP code to watch all episodes through the Finale!`
          : `អ្នកអាចទស្សនា Free ${freeCount} ភាគដំបូង (ភាគទី ១ និងភាគទី ${freeCount})។ សូមទិញ VIP ឬបញ្ចូលកូដ VIP ដើម្បីទស្សនាគ្រប់រឿងដល់ភាគបញ្ចប់!`;
      els.vipPlayerLock.hidden = false;
    }
    return;
  }
  if (els.vipPlayerLock) els.vipPlayerLock.hidden = true;

  const servers = buildServersList(movie, state.currentEpisodeIndex);
  renderServerPills(servers);

  // Show/hide Prev & Next Episode controls inside player bar
  const totalEps = movie.episodes?.length || 0;
  els.prevEpCtrlBtn.hidden = totalEps <= 1 || state.currentEpisodeIndex <= 0;
  els.nextEpCtrlBtn.hidden = totalEps <= 1 || state.currentEpisodeIndex >= totalEps - 1;

  const server = servers[state.currentServerIndex] || servers[0];
  if (!server) {
    els.playerFallbackMsg.textContent =
      state.lang === 'en' ? 'No stream source available for this title.' : 'មិនមានតំណវីដេអូសម្រាប់រឿងនេះទេ។';
    els.playerFallbackBanner.hidden = false;
    return;
  }

  if (server.isEmbed) {
    els.videoPlayer.pause();
    els.videoPlayer.hidden = true;
    els.playerControls.hidden = true;
    els.centerPlayBtn.hidden = true;
    els.customSubtitleBox.hidden = true;
    els.embedPlayer.src = server.url;
    els.embedPlayer.hidden = false;
  } else {
    els.embedPlayer.src = 'about:blank';
    els.embedPlayer.hidden = true;
    els.videoPlayer.hidden = false;
    els.playerControls.hidden = false;
    els.centerPlayBtn.hidden = false;

    els.videoPlayer.poster = movie.backdrop || movie.poster;
    els.videoPlayer.src = server.url;
    els.videoPlayer.load();

    if (resumeFromHistory) {
      const saved = state.userState.history?.[movie.id];
      if (saved && (saved.episodeIndex || 0) === state.currentEpisodeIndex && saved.time > 5) {
        els.videoPlayer.addEventListener(
          'loadedmetadata',
          () => {
            if (saved.time < els.videoPlayer.duration - 12) {
              els.videoPlayer.currentTime = saved.time;
              updateActiveSubtitleCue(saved.time);
            }
          },
          { once: true }
        );
      }
    }

    els.videoPlayer.play().catch(() => {
      els.playerContainer.classList.remove('is-playing');
    });

    const activeSubs = getActiveSubtitles();
    if (state.activeSubtitleLang !== 'off' && activeSubs.length > 0) {
      const pick = activeSubs.some((s) => s.lang === state.activeSubtitleLang)
        ? state.activeSubtitleLang
        : activeSubs[0].lang;
      loadSubtitleTrack(pick);
    } else if (activeSubs.length === 0) {
      state.parsedCues = [];
      els.customSubtitleBox.hidden = true;
      renderSubtitleOptions();
    }
  }
}

function renderServerPills(servers) {
  els.serverPills.innerHTML = servers
    .map(
      (srv, idx) => `
      <button class="server-pill ${idx === state.currentServerIndex ? 'active' : ''}" data-srv-idx="${idx}">
        ${escapeHtml(srv.label)}
      </button>
    `
    )
    .join('');

  els.serverPills.querySelectorAll('.server-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.currentServerIndex = Number(btn.dataset.srvIdx);
      loadCurrentSource(false);
    });
  });
}

function updateWatchSaveButton() {
  const movie = state.currentMovie;
  if (!movie) return;
  const isSaved = state.userState.watchlist.includes(movie.id);
  els.watchSaveBtn.classList.toggle('is-active', isSaved);
  els.watchSaveText.textContent = isSaved ? t('savedList') : t('saveList');
}

function renderWatchDetails() {
  const movie = state.currentMovie;
  if (!movie) return;

  els.watchHeaderTitle.textContent = getMovieTitle(movie);
  if (movie.episodes && movie.episodes.length > 0) {
    const ep = movie.episodes[state.currentEpisodeIndex];
    els.watchHeaderEp.textContent = `EP ${ep.number || state.currentEpisodeIndex + 1} • ${getEpisodeTitle(ep, state.currentEpisodeIndex)}`;
    els.watchHeaderEp.hidden = false;
  } else {
    els.watchHeaderEp.hidden = true;
  }

  const watchSubText = getMovieSubtitle(movie);
  els.watchPosterThumb.src = movie.poster;
  els.watchMovieTitle.textContent = getMovieTitle(movie);
  els.watchMovieEnTitle.textContent = watchSubText;
  els.watchMovieEnTitle.hidden = !watchSubText;
  els.watchMovieRating.textContent = `★ ${Number(movie.rating || 8.5).toFixed(1)}`;
  els.watchMovieSynopsis.textContent = getMovieSynopsis(movie);

  els.watchMetaTags.innerHTML = `
    <span class="pill pill-gold">${escapeHtml(localizeQuality(movie.quality))}</span>
    <span class="pill pill-glass">${movie.year}</span>
    <span class="pill pill-glass">${escapeHtml(localizeDuration(movie.duration))}</span>
    <span class="pill pill-glass">${escapeHtml(localizeLanguage(movie.language))}</span>
    ${(movie.genres || []).map((g) => `<span class="pill pill-glass">${escapeHtml(translateGenre(g))}</span>`).join('')}
  `;

  els.watchMovieCredits.innerHTML = `
    <span><strong>${t('directorLabel')}:</strong> ${escapeHtml(movie.director || '-')}</span>
    <span><strong>${t('castLabel')}:</strong> ${(movie.cast || []).map(escapeHtml).join(', ') || '-'}</span>
    <span><strong>${t('viewsLabel')}:</strong> ${formatViews(movie.views)}</span>
  `;

  const isLiked = state.userState.likes.includes(movie.id);
  els.watchLikeBtn.classList.toggle('is-active', isLiked);
  els.watchLikesCount.textContent = formatViews(movie.likes || 0);
  updateWatchSaveButton();

  els.watchAddEpisodeBtn.hidden = movie.id.startsWith('local-');
  if (els.watchEditBtn) els.watchEditBtn.hidden = movie.id.startsWith('local-');

  if (movie.episodes && movie.episodes.length > 0) {
    els.episodesPanel.hidden = false;
    const totalEps = movie.episodes.length;
    const chunkSize = 20;
    const totalRanges = Math.ceil(totalEps / chunkSize);
    if (state.episodeRangePage >= totalRanges) state.episodeRangePage = 0;

    els.episodesCount.textContent = `${totalEps} ${t('episodesWord')}${isMovieCompleted(movie) ? ` • ${t('completedShort')}` : ''}`;

    if (els.episodeRangeTabs) {
      if (totalEps > chunkSize) {
        els.episodeRangeTabs.hidden = false;
        els.episodeRangeTabs.innerHTML = Array.from({ length: totalRanges }, (_, rIdx) => {
          const from = rIdx * chunkSize + 1;
          const to = Math.min(totalEps, (rIdx + 1) * chunkSize);
          return `<button type="button" class="ep-range-tab ${rIdx === state.episodeRangePage ? 'active' : ''}" data-ep-range="${rIdx}">${from}–${to}</button>`;
        }).join('');
        els.episodeRangeTabs.querySelectorAll('.ep-range-tab').forEach((tab) => {
          tab.addEventListener('click', () => {
            state.episodeRangePage = Number(tab.dataset.epRange);
            renderWatchDetails();
          });
        });
      } else {
        els.episodeRangeTabs.hidden = true;
        els.episodeRangeTabs.innerHTML = '';
      }
    }

    const rangeStart = totalEps > chunkSize ? state.episodeRangePage * chunkSize : 0;
    const rangeEnd = totalEps > chunkSize ? Math.min(totalEps, rangeStart + chunkSize) : totalEps;
    const visibleEpisodes = movie.episodes.slice(rangeStart, rangeEnd);

    els.episodesGrid.innerHTML = visibleEpisodes
      .map((ep, offset) => {
        const i = rangeStart + offset;
        const locked = isEpisodeLocked(movie, i);
        return `
        <button class="ep-btn ${i === state.currentEpisodeIndex ? 'active' : ''} ${locked ? 'is-locked' : ''}" data-ep-idx="${i}">
          <span class="ep-tag-row">
            <span class="ep-num">EP ${ep.number || i + 1} • ${escapeHtml(ep.duration || '30m')}${ep.isFinale ? ` • ${escapeHtml(t('finaleTag'))}` : ''}</span>
            ${getEpisodeAccessBadge(i, locked)}
          </span>
          <span class="ep-name">${escapeHtml(getEpisodeTitle(ep, i))}</span>
        </button>
      `;
      })
      .join('');

    els.episodesGrid.querySelectorAll('.ep-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currentEpisodeIndex = Number(btn.dataset.epIdx);
        state.episodeRangePage = Math.floor(state.currentEpisodeIndex / chunkSize);
        state.currentServerIndex = 0;
        renderWatchDetails();
        loadCurrentSource(false);
        if (isEpisodeLocked(movie, state.currentEpisodeIndex)) {
          openVipModal();
        }
      });
    });
  } else {
    els.episodesPanel.hidden = true;
  }

  renderComments();

  // Related sidebar
  const related = state.movies
    .filter((m) => m.id !== movie.id)
    .sort((a, b) => {
      const overlapA = (a.genres || []).filter((g) => (movie.genres || []).includes(g)).length;
      const overlapB = (b.genres || []).filter((g) => (movie.genres || []).includes(g)).length;
      return overlapB - overlapA || (b.rating || 0) - (a.rating || 0);
    })
    .slice(0, 6);

  els.relatedList.innerHTML = '';
  related.forEach((rel) => {
    const item = document.createElement('div');
    item.className = 'related-item';
    item.innerHTML = `
      <img src="${escapeHtml(rel.poster)}" alt="${escapeHtml(getMovieTitle(rel))}" loading="lazy" />
      <div class="related-info">
        <div class="related-title">${escapeHtml(getMovieTitle(rel))}</div>
        <div class="related-meta"><span class="related-meta-rating">★ ${Number(rel.rating).toFixed(1)}</span> • ${rel.year} • ${escapeHtml(localizeDuration(rel.duration))}</div>
        <div class="related-meta">${(rel.genres || []).slice(0, 2).map((g) => escapeHtml(translateGenre(g))).join(' • ')}</div>
      </div>
    `;
    item.addEventListener('click', () => openWatchView(rel, 0));
    els.relatedList.appendChild(item);
  });
}

function renderComments() {
  const comments = state.currentMovie?.comments || [];
  els.commentsCount.textContent = String(comments.length);
  if (!comments.length) {
    els.commentsList.innerHTML = `<p style="color:var(--text-muted);font-size:0.9rem;padding:8px 4px;">${
      state.lang === 'en' ? 'Be the first to review this movie!' : 'សូមធ្វើជាអ្នកដំបូងដែលបញ្ចេញមតិអំពីភាពយន្តនេះ!'
    }</p>`;
    return;
  }

  els.commentsList.innerHTML = comments
    .map((c) => {
      const author = String(c.author || 'Guest').trim();
      const initial = Array.from(author)[0]?.toUpperCase() || 'K';
      return `
        <div class="comment-item">
          <div class="comment-head">
            <div class="comment-user">
              <span class="comment-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
              <div>
                <span class="comment-author">${escapeHtml(author)}</span>
                <span class="comment-date">${escapeHtml(formatDate(c.createdAt))}</span>
              </div>
            </div>
            <span class="comment-stars">${'★'.repeat(c.rating || 5)}${'☆'.repeat(5 - (c.rating || 5))}</span>
          </div>
          <p class="comment-body">${escapeHtml(c.text)}</p>
        </div>
      `;
    })
    .join('');
}

// ==================== PLAYER CONTROLS WIRING ====================
function setupPlayerControls() {
  const v = els.videoPlayer;
  applySubtitleSize(state.subSize);

  const applyBrightCinema = () => {
    v.classList.toggle('bright-cinema', Boolean(state.brightCinema));
    els.enhance2kBtn?.classList.toggle('active', Boolean(state.brightCinema));
  };
  applyBrightCinema();
  els.enhance2kBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.brightCinema = !state.brightCinema;
    localStorage.setItem('kinokh_bright_cinema', state.brightCinema ? '1' : '0');
    applyBrightCinema();
    showPlayerOsd(state.brightCinema ? '☀️ Bright Cinema: ON' : '🎬 Native Video: ON');
  });

  const togglePlay = () => {
    if (v.hidden) return;
    if (v.paused || v.ended) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const showControlsTemporarily = () => {
    els.playerContainer.classList.remove('controls-hidden');
    clearTimeout(state.controlsHideTimer);
    if (!v.paused && !v.ended) {
      state.controlsHideTimer = setTimeout(() => {
        if (els.subtitleMenu.hidden && els.speedMenu.hidden) {
          els.playerContainer.classList.add('controls-hidden');
        }
      }, 2800);
    }
  };

  const seekBy = (delta) => {
    if (v.hidden) return;
    v.currentTime = Math.min(v.duration || 0, Math.max(0, v.currentTime + delta));
    updateActiveSubtitleCue(v.currentTime);
    showPlayerOsd(delta > 0 ? `+${delta}s ⏩` : `⏪ ${delta}s`);
    showControlsTemporarily();
  };

  els.playerContainer.addEventListener('mousemove', showControlsTemporarily);
  els.playerContainer.addEventListener('touchstart', showControlsTemporarily, { passive: true });
  v.addEventListener('click', () => {
    els.subtitleMenu.hidden = true;
    els.speedMenu.hidden = true;
    togglePlay();
  });
  v.addEventListener('dblclick', () => toggleFullscreen());
  els.centerPlayBtn.addEventListener('click', togglePlay);
  els.playPauseBtn.addEventListener('click', togglePlay);

  els.skipBackBtn.addEventListener('click', () => seekBy(-10));
  els.skipFwdBtn.addEventListener('click', () => seekBy(10));

  els.prevEpCtrlBtn.addEventListener('click', () => {
    if (state.currentEpisodeIndex > 0) {
      state.currentEpisodeIndex -= 1;
      state.episodeRangePage = Math.floor(state.currentEpisodeIndex / 20);
      state.currentServerIndex = 0;
      renderWatchDetails();
      loadCurrentSource(false);
    }
  });
  els.nextEpCtrlBtn.addEventListener('click', () => {
    const total = state.currentMovie?.episodes?.length || 0;
    if (state.currentEpisodeIndex + 1 < total) {
      state.currentEpisodeIndex += 1;
      state.episodeRangePage = Math.floor(state.currentEpisodeIndex / 20);
      state.currentServerIndex = 0;
      renderWatchDetails();
      loadCurrentSource(false);
    }
  });

  // Play/Pause UI state
  v.addEventListener('play', () => {
    els.playerContainer.classList.add('is-playing');
    els.iconPlay.hidden = true;
    els.iconPause.hidden = false;
    showControlsTemporarily();
  });

  v.addEventListener('pause', () => {
    els.playerContainer.classList.remove('is-playing');
    els.playerContainer.classList.remove('controls-hidden');
    els.iconPlay.hidden = false;
    els.iconPause.hidden = true;
  });

  v.addEventListener('waiting', () => {
    els.playerSpinner.hidden = false;
  });
  v.addEventListener('playing', () => {
    els.playerSpinner.hidden = true;
    els.playerFallbackBanner.hidden = true;
  });
  v.addEventListener('canplay', () => {
    els.playerSpinner.hidden = true;
  });

  v.addEventListener('error', () => {
    els.playerSpinner.hidden = true;
    if (!els.watchView.hidden && !v.hidden) {
      const servers = buildServersList(state.currentMovie, state.currentEpisodeIndex);
      if (state.currentServerIndex + 1 < servers.length) {
        state.currentServerIndex += 1;
        loadCurrentSource(false);
        return;
      }
      const isMissingLocalOnCloud =
        state.runtime?.isCloudEphemeral && String(v.getAttribute('src') || '').startsWith('/videos/');
      if (isMissingLocalOnCloud) {
        els.playerFallbackMsg.textContent =
          state.lang === 'en'
            ? 'Connecting to KinoKH Drive E: cinema server — please wait a moment and retry, or switch server.'
            : 'កំពុងភ្ជាប់ទៅម៉ាស៊ីនមេវីដេអូ KinoKH (Drive E:) — សូមរង់ចាំបន្តិច រួចសាកល្បងម្ដងទៀត ឬចុចប្ដូរ Server!';
      } else {
        els.playerFallbackMsg.textContent =
          state.lang === 'en'
            ? 'Could not load this stream (offline or blocked). Try switching servers or playing a local video.'
            : 'មិនអាចផ្ទុកវីដេអូពី Server នេះបានទេ (អាចគ្មានអ៊ីនធឺណិត)។ សាកល្បងប្ដូរ Server ឬមើលវីដេអូក្នុងបណ្ណាល័យ។';
      }
      els.playerFallbackBanner.hidden = false;
    }
  });

  els.fallbackEditMovieBtn?.addEventListener('click', () => {
    if (state.currentMovie && !state.currentMovie.id.startsWith('local-')) {
      openEditMovieModal(state.currentMovie);
    }
  });

  els.switchServerBtn.addEventListener('click', () => {
    const servers = buildServersList(state.currentMovie, state.currentEpisodeIndex);
    if (servers.length > 1) {
      state.currentServerIndex = (state.currentServerIndex + 1) % servers.length;
      loadCurrentSource(false);
    } else {
      els.playerFallbackBanner.hidden = true;
    }
  });

  // Time & progress + Continue Watching persistence
  let lastSavedSec = 0;
  v.addEventListener('timeupdate', () => {
    const dur = v.duration || 0;
    const cur = v.currentTime || 0;
    els.currentTimeLabel.textContent = formatTime(cur);
    els.durationLabel.textContent = formatTime(dur);

    if (dur > 0) {
      const pct = (cur / dur) * 100;
      els.timelineProgress.style.width = `${pct}%`;
      els.timelineThumb.style.left = `${pct}%`;

      if (v.buffered.length > 0) {
        const bufEnd = v.buffered.end(v.buffered.length - 1);
        els.timelineBuffered.style.width = `${Math.min(100, (bufEnd / dur) * 100)}%`;
      }

      if (state.currentMovie && Math.abs(cur - lastSavedSec) >= 4) {
        lastSavedSec = cur;
        state.userState.history[state.currentMovie.id] = {
          time: cur,
          duration: dur,
          episodeIndex: state.currentEpisodeIndex,
          updatedAt: Date.now(),
        };
        persistUserState();
      }
    }

    updateActiveSubtitleCue(cur);
  });

  v.addEventListener('seeked', () => {
    updateActiveSubtitleCue(v.currentTime || 0);
  });

  // Ended -> Next episode auto-countdown (or VIP upsell after Free episodes!)
  v.addEventListener('ended', () => {
    const movie = state.currentMovie;
    if (movie?.episodes?.length && state.currentEpisodeIndex + 1 < movie.episodes.length) {
      const nextIdx = state.currentEpisodeIndex + 1;
      if (isEpisodeLocked(movie, nextIdx)) {
        state.currentEpisodeIndex = nextIdx;
        state.episodeRangePage = Math.floor(nextIdx / 20);
        renderWatchDetails();
        loadCurrentSource(false);
        openVipModal();
        return;
      }
      const nextEp = movie.episodes[nextIdx];
      els.nextEpTitle.textContent = `EP ${nextEp.number || nextIdx + 1}: ${getEpisodeTitle(nextEp, nextIdx)}`;
      let count = 8;
      els.nextEpCountdown.textContent = String(count);
      els.nextEpOverlay.hidden = false;

      clearInterval(state.nextEpInterval);
      state.nextEpInterval = setInterval(() => {
        count -= 1;
        els.nextEpCountdown.textContent = String(count);
        if (count <= 0) {
          clearInterval(state.nextEpInterval);
          state.currentEpisodeIndex = nextIdx;
          state.episodeRangePage = Math.floor(state.currentEpisodeIndex / 20);
          renderWatchDetails();
          loadCurrentSource(false);
        }
      }, 1000);
    }
  });

  els.playNextEpNow.addEventListener('click', () => {
    clearInterval(state.nextEpInterval);
    state.currentEpisodeIndex += 1;
    state.episodeRangePage = Math.floor(state.currentEpisodeIndex / 20);
    renderWatchDetails();
    loadCurrentSource(false);
  });
  els.cancelNextEp.addEventListener('click', () => {
    clearInterval(state.nextEpInterval);
    els.nextEpOverlay.hidden = true;
  });

  // Timeline scrubbing (Mouse + Touch)
  let isScrubbing = false;
  const scrubToClientX = (clientX) => {
    const rect = els.timelineWrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    if (v.duration) {
      v.currentTime = ratio * v.duration;
      updateActiveSubtitleCue(v.currentTime);
    }
  };

  els.timelineWrap.addEventListener('mousemove', (e) => {
    const rect = els.timelineWrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    els.timelineTooltip.style.left = `${ratio * 100}%`;
    els.timelineTooltip.textContent = formatTime((v.duration || 0) * ratio);
    if (isScrubbing) scrubToClientX(e.clientX);
  });

  els.timelineWrap.addEventListener('mousedown', (e) => {
    isScrubbing = true;
    scrubToClientX(e.clientX);
  });
  window.addEventListener('mouseup', () => {
    isScrubbing = false;
  });

  els.timelineWrap.addEventListener('touchstart', (e) => {
    isScrubbing = true;
    if (e.touches[0]) scrubToClientX(e.touches[0].clientX);
  }, { passive: true });
  els.timelineWrap.addEventListener('touchmove', (e) => {
    if (isScrubbing && e.touches[0]) scrubToClientX(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchend', () => {
    isScrubbing = false;
  });

  // Volume & Mute
  const updateVolIcons = () => {
    const muted = v.muted || v.volume === 0;
    els.iconVolHigh.hidden = muted;
    els.iconVolMute.hidden = !muted;
  };
  els.volumeSlider.addEventListener('input', () => {
    v.volume = Number(els.volumeSlider.value);
    v.muted = v.volume === 0;
    updateVolIcons();
  });
  els.muteBtn.addEventListener('click', () => {
    v.muted = !v.muted;
    els.volumeSlider.value = v.muted ? '0' : String(v.volume || 1);
    updateVolIcons();
    showPlayerOsd(v.muted ? '🔇 Muted' : `🔊 ${Math.round(v.volume * 100)}%`);
  });

  // Subtitles & Speed Menus
  els.subtitleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    els.speedMenu.hidden = true;
    els.subtitleMenu.hidden = !els.subtitleMenu.hidden;
  });
  els.speedBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    els.subtitleMenu.hidden = true;
    els.speedMenu.hidden = !els.speedMenu.hidden;
  });

  els.subSizePicker?.querySelectorAll('.sub-size-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applySubtitleSize(btn.dataset.subSize);
    });
  });

  els.speedMenu.querySelectorAll('[data-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spd = Number(btn.dataset.speed);
      v.playbackRate = spd;
      els.speedBtn.textContent = `${spd}x`;
      els.speedMenu.querySelectorAll('.popover-item').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      els.speedMenu.hidden = true;
      showPlayerOsd(`Speed ${spd}x`);
    });
  });

  // PiP & Fullscreen
  els.pipBtn.addEventListener('click', async () => {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (document.pictureInPictureEnabled && !v.hidden) {
        await v.requestPictureInPicture();
      }
    } catch {
      // ignore if unsupported
    }
  });

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      els.playerContainer.requestFullscreen?.().then(() => {
        screen.orientation?.lock?.('landscape').catch(() => {});
      }).catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
      screen.orientation?.unlock?.();
    }
  };
  els.fullscreenBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    const isFs = Boolean(document.fullscreenElement);
    if (els.iconFsEnter) els.iconFsEnter.hidden = isFs;
    if (els.iconFsExit) els.iconFsExit.hidden = !isFs;
    if (!isFs) screen.orientation?.unlock?.();
  });

  // Lights Out
  const toggleLightsOut = () => {
    const isOn = document.body.classList.toggle('lights-out');
    els.lightsOutBtn.querySelector('span').textContent = isOn ? t('lightsOn') : t('lightsOut');
  };
  els.lightsOutBtn.addEventListener('click', toggleLightsOut);
  els.lightsOutOverlay.addEventListener('click', toggleLightsOut);

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }

    if (
      e.key === '/' &&
      els.watchView.hidden &&
      els.detailModal.hidden &&
      els.uploadModal.hidden &&
      els.episodeModal.hidden &&
      (!els.editMovieModal || els.editMovieModal.hidden)
    ) {
      e.preventDefault();
      els.searchInput.focus();
      return;
    }

    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      if (!state.isAdmin) openAdminLoginModal();
      return;
    }

    if (e.key === 'Escape') {
      if (!els.adminLoginModal.hidden) closeAdminLoginModal();
      else if (els.vipAdminModal && !els.vipAdminModal.hidden) closeVipAdminModal();
      else if (els.vipModal && !els.vipModal.hidden) closeVipModal();
      else if (els.requestModal && !els.requestModal.hidden) closeRequestModal();
      else if (els.editMovieModal && !els.editMovieModal.hidden) closeEditMovieModal();
      else if (!els.episodeModal.hidden) closeEpisodeModal();
      else if (!els.detailModal.hidden) closeDetailModal();
      else if (!els.uploadModal.hidden) closeUploadModal();
      else if (document.body.classList.contains('lights-out')) toggleLightsOut();
      return;
    }

    if (els.watchView.hidden || els.videoPlayer.hidden) return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekBy(10);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekBy(-10);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      v.volume = Math.min(1, Number((v.volume + 0.1).toFixed(2)));
      v.muted = false;
      els.volumeSlider.value = String(v.volume);
      updateVolIcons();
      showPlayerOsd(`🔊 ${Math.round(v.volume * 100)}%`);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      v.volume = Math.max(0, Number((v.volume - 0.1).toFixed(2)));
      els.volumeSlider.value = String(v.volume);
      updateVolIcons();
      showPlayerOsd(`🔊 ${Math.round(v.volume * 100)}%`);
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      els.muteBtn.click();
    } else if (e.key.toLowerCase() === 'c') {
      e.preventDefault();
      if (state.activeSubtitleLang === 'off') {
        const firstSub = state.currentMovie?.subtitles?.[0]?.lang;
        if (firstSub) {
          loadSubtitleTrack(firstSub);
          showPlayerOsd(`CC: ${firstSub.toUpperCase()}`);
        }
      } else {
        loadSubtitleTrack('off');
        showPlayerOsd('CC Off');
      }
    }
  });
}

// ==================== UPLOAD / ADD MOVIE & FOLDER IMPORT ====================
const CLIENT_VIDEO_EXTS = /\.(mp4|mkv|webm|mov|m4v|ogg)$/i;
const CLIENT_IMAGE_EXTS = /\.(png|jpe?g|webp|gif)$/i;

function normalizeKhmerDigits(str) {
  return String(str || '').replace(/[\u17E0-\u17E9]/g, (ch) => String(ch.charCodeAt(0) - 0x17e0));
}

function extractClientEpisodeNum(filename, fallbackIdx = 0) {
  const stem = normalizeKhmerDigits(String(filename || '').replace(/\.[^.]+$/, ''));
  const explicit = /(?:ep|episode|ភាគ|part|e|p)\s*[-_.:#]?\s*(\d{1,4})/i.exec(stem);
  if (explicit) return parseInt(explicit[1], 10);
  const leading = /^\s*(\d{1,4})(?:\D|$)/.exec(stem);
  if (leading) return parseInt(leading[1], 10);
  const anyNum = /(\d{1,4})/.exec(stem);
  if (anyNum) return parseInt(anyNum[1], 10);
  return fallbackIdx + 1;
}

function sortVideoFilesNaturally(files) {
  return [...files].sort((a, b) => {
    const numA = extractClientEpisodeNum(a.name, 99999);
    const numB = extractClientEpisodeNum(b.name, 99999);
    if (numA !== numB) return numA - numB;
    return normalizeKhmerDigits(a.name).localeCompare(normalizeKhmerDigits(b.name), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  });
}

function readAllDirectoryEntries(dirReader) {
  return new Promise((resolve) => {
    const all = [];
    const readBatch = () => {
      dirReader.readEntries(
        (entries) => {
          if (!entries.length) resolve(all);
          else {
            all.push(...entries);
            readBatch();
          }
        },
        () => resolve(all)
      );
    };
    readBatch();
  });
}

async function traverseEntry(entry, outFiles) {
  if (!entry) return;
  if (entry.isFile) {
    await new Promise((resolve) => {
      entry.file(
        (f) => {
          outFiles.push(f);
          resolve();
        },
        () => resolve()
      );
    });
  } else if (entry.isDirectory) {
    const entries = await readAllDirectoryEntries(entry.createReader());
    for (const child of entries) {
      await traverseEntry(child, outFiles);
    }
  }
}

async function collectFilesFromDrop(dataTransfer) {
  const items = Array.from(dataTransfer?.items || []);
  let folderName = '';
  const collected = [];

  const entries = items
    .map((item) => (typeof item.webkitGetAsEntry === 'function' ? item.webkitGetAsEntry() : null))
    .filter(Boolean);

  if (entries.length) {
    for (const entry of entries) {
      if (entry.isDirectory && !folderName) folderName = entry.name;
      await traverseEntry(entry, collected);
    }
    return { files: collected, folderName };
  }

  return { files: Array.from(dataTransfer?.files || []), folderName: '' };
}

function renderCloudSyncNotice(targetEl, currentTab) {
  if (!targetEl) return;
  const { isCloudEphemeral, githubSyncEnabled, r2StorageEnabled } = state.runtime || {};
  if (!isCloudEphemeral && !githubSyncEnabled && !r2StorageEnabled) {
    targetEl.hidden = true;
    return;
  }

  const isLocalUploadTab = currentTab === 'folder' || currentTab === 'file';
  targetEl.hidden = false;

  if (r2StorageEnabled && isLocalUploadTab) {
    targetEl.className = 'cloud-sync-notice is-synced';
    targetEl.innerHTML =
      state.lang === 'en'
        ? '<strong>☁️ Cloudflare R2 Storage Active!</strong> Direct <code>.mp4</code> folders &amp; videos uploaded here stream permanently from Cloudflare R2 global CDN!'
        : '<strong>☁️ ប្រព័ន្ធផ្ទុកវីដេអូ Cloudflare R2 កំពុងដំណើរការ!</strong> រាល់ថត <code>.mp4</code> និងវីដេអូដែលអ្នកផ្ទុកទីនេះ នឹងរក្សាទុកអចិន្ត្រៃយ៍ និងលេងលឿនគ្រប់ពេលលើអនឡាញ!';
  } else if (githubSyncEnabled && !isLocalUploadTab) {
    targetEl.className = 'cloud-sync-notice is-synced';
    targetEl.innerHTML =
      state.lang === 'en'
        ? '<strong>☁️ GitHub Auto-Save Active:</strong> Movies, posters &amp; URLs added here are permanently saved to GitHub and will never vanish on Render restarts!'
        : '<strong>☁️ ប្រព័ន្ធ Auto-Save ចូល GitHub កំពុងដំណើរការ!</strong> រាល់រឿង, រូប Poster និងតំណ YouTube/Google Drive ដែលអ្នកបន្ថែមទីនេះ នឹងរក្សាទុកអចិន្ត្រៃយ៍មិនបាត់ឡើយ!';
  } else if (isCloudEphemeral && isLocalUploadTab) {
    targetEl.className = 'cloud-sync-notice';
    targetEl.innerHTML =
      state.lang === 'en'
        ? '<strong>⚠️ Render Free Plan Warning:</strong> Direct <code>.mp4</code> uploads here will be erased when Render restarts unless <strong>Cloudflare R2</strong> is configured. Use the <strong>🔗 URL / YouTube / Google Drive</strong> tab (paste 1 link per line for all episodes!), or connect Cloudflare R2.'
        : '<strong>⚠️ ប្រយ័ត្នលើ Render Free៖</strong> ការផ្ទុក <code>.mp4</code> ផ្ទាល់នៅទីនេះនឹងបាត់ពេល Render Restart (លុះត្រាតែភ្ជាប់ <strong>Cloudflare R2</strong>)។ សូមប្រើ Tab <strong>🔗 URL / YouTube / Google Drive</strong> វិញ (១ បន្ទាត់ = ១ ភាគ!) ឬភ្ជាប់ Cloudflare R2។';
  } else {
    targetEl.className = 'cloud-sync-notice';
    targetEl.innerHTML =
      state.lang === 'en'
        ? '<strong>⚠️ Cloud Auto-Save Not Configured:</strong> Add <code>GITHUB_TOKEN</code> in Render Environment so added movies save permanently to GitHub!'
        : '<strong>⚠️ មិនទាន់ភ្ជាប់ GitHub Auto-Save៖</strong> សូមបន្ថែម <code>GITHUB_TOKEN</code> ក្នុង Render Environment ដើម្បីឲ្យរឿងដែល Add ថ្មីរក្សាទុកអចិន្ត្រៃយ៍លើ GitHub!';
  }
}

function setUploadTab(tabName) {
  state.uploadTab = tabName;
  document.querySelectorAll('.upload-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  els.tabPanelFolder.hidden = tabName !== 'folder';
  els.tabPanelFile.hidden = tabName !== 'file';
  els.tabPanelUrl.hidden = tabName !== 'url';
  renderCloudSyncNotice(els.cloudSyncNotice, tabName);
  syncSeriesEp1Panel();
}

function syncSeriesEp1Panel() {
  const typeVal = $('upType').value;
  if (els.seriesEp1Panel) {
    // Only show single EP 1 helper when NOT using multi-episode folder tab
    els.seriesEp1Panel.hidden = state.uploadTab === 'folder' || !(typeVal === 'series' || typeVal === 'anime');
  }
}

function renderFolderPreview() {
  const files = state.selectedFolderFiles;
  els.folderPreviewWrap.hidden = files.length === 0;
  if (!files.length) {
    els.folderDropText.textContent = t('dropFolderText');
    return;
  }

  const totalBytes = files.reduce((sum, f) => sum + (f.size || 0), 0);
  els.folderPreviewName.textContent = state.selectedFolderName || (state.lang === 'en' ? 'Selected Folder' : 'ថតដែលបានជ្រើស');
  els.folderPreviewCount.textContent = `${files.length} ${t('episodesWord')}`;
  els.folderPreviewSize.textContent = formatFileSize(totalBytes);
  els.folderDropText.textContent = `✓ ${els.folderPreviewName.textContent} (${files.length} ${t('episodesWord')} • ${formatFileSize(totalBytes)})`;

  els.folderEpisodeList.innerHTML = files
    .map(
      (f, idx) => `
      <div class="folder-ep-item">
        <div class="folder-ep-left">
          <span class="ep-manage-badge">EP ${idx + 1}</span>
          <span class="folder-ep-name" title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</span>
        </div>
        <span class="folder-ep-size">${formatFileSize(f.size)}</span>
        <button type="button" class="ep-icon-btn danger" data-rm-folder-ep="${idx}" title="Remove" aria-label="Remove">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>
    `
    )
    .join('');

  els.folderEpisodeList.querySelectorAll('[data-rm-folder-ep]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.rmFolderEp);
      state.selectedFolderFiles.splice(idx, 1);
      renderFolderPreview();
    });
  });
}

function applyPickedFolderFiles(rawFiles, detectedFolderName = '') {
  const all = Array.from(rawFiles || []);
  const videos = sortVideoFilesNaturally(all.filter((f) => CLIENT_VIDEO_EXTS.test(f.name)));
  const image = all.find((f) => CLIENT_IMAGE_EXTS.test(f.name));

  if (!videos.length) {
    showToast(state.lang === 'en' ? 'No video files (.mp4, .mkv, .webm) found in this folder!' : 'មិនមានឯកសារវីដេអូ (.mp4, .mkv, .webm) ក្នុងថតនេះទេ!');
    return;
  }

  let folderName = detectedFolderName;
  if (!folderName && videos[0]?.webkitRelativePath) {
    folderName = videos[0].webkitRelativePath.split('/')[0] || '';
  }

  state.selectedFolderName = folderName;
  state.selectedFolderFiles = videos;
  state.selectedFolderPoster = image || null;

  if (folderName && !$('upTitleKh').value.trim()) {
    $('upTitleKh').value = folderName.replace(/[-_]+/g, ' ').trim();
  }
  $('upType').value = 'series';
  setUploadTab('folder');

  // Auto-preview detected poster image from inside the folder
  if (image && !els.upPosterFile.files[0]) {
    els.posterDropText.textContent = `✓ ${image.name} (Auto)`;
    els.posterPreviewImg.src = URL.createObjectURL(image);
    els.posterPreviewImg.hidden = false;
  }

  renderFolderPreview();
}

function openUploadModal(defaultTab) {
  if (!state.isAdmin) {
    openAdminLoginModal();
    return;
  }
  const chosenTab =
    defaultTab || (state.runtime?.isCloudEphemeral && !state.runtime?.r2StorageEnabled ? 'url' : 'folder');
  els.uploadForm.reset();
  state.selectedVideoFile = null;
  state.selectedFolderName = '';
  state.selectedFolderFiles = [];
  state.selectedFolderPoster = null;
  els.videoDropText.textContent = t('dropVideoText');
  els.folderDropText.textContent = t('dropFolderText');
  els.folderPreviewWrap.hidden = true;
  if (els.urlBatchSummary) els.urlBatchSummary.hidden = true;
  els.posterDropText.textContent = t('choosePosterBtn');
  els.posterPreviewImg.hidden = true;
  els.posterPreviewImg.removeAttribute('src');
  els.uploadProgressWrap.hidden = true;
  els.uploadProgressFill.style.width = '0%';
  setUploadTab(chosenTab);
  els.uploadModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function openUploadModalWithLocalVideo(vid, cleanName) {
  openUploadModal('url');
  $('upTitleKh').value = cleanName;
  $('upVideoUrl').value = vid.url;
  $('upType').value = 'series';
  syncSeriesEp1Panel();
}

function closeUploadModal() {
  els.uploadModal.hidden = true;
  document.body.style.overflow = '';
}

function uploadBinaryWithProgress(endpoint, file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);
    xhr.setRequestHeader('Content-Type', 'application/octet-stream');
    xhr.setRequestHeader('X-File-Name', encodeURIComponent(file.name));

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        reject(new Error(xhr.responseText || `Upload error ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error('Network error while uploading'));
    xhr.send(file);
  });
}

function setupUploadModal() {
  els.openUploadBtn.addEventListener('click', () => openUploadModal());
  els.welcomeFolderBtn?.addEventListener('click', () => openUploadModal('folder'));
  els.welcomeAddBtn?.addEventListener('click', () => openUploadModal());
  els.welcomeLocalBtn?.addEventListener('click', () => setActiveView('local'));
  $('footerUploadBtn')?.addEventListener('click', () => openUploadModal());
  els.closeUploadModal.addEventListener('click', closeUploadModal);
  els.cancelUploadBtn.addEventListener('click', closeUploadModal);
  els.uploadModal.addEventListener('click', (e) => {
    if (e.target === els.uploadModal) closeUploadModal();
  });

  $('upType').addEventListener('change', syncSeriesEp1Panel);

  // Tabs
  document.querySelectorAll('.upload-tab').forEach((tab) => {
    tab.addEventListener('click', () => setUploadTab(tab.dataset.tab));
  });

  // Folder Picker & Drag-and-Drop
  els.upFolderFiles.addEventListener('change', () => {
    applyPickedFolderFiles(els.upFolderFiles.files);
  });

  ['dragenter', 'dragover'].forEach((ev) => {
    els.folderDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.folderDropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    els.folderDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.folderDropzone.classList.remove('dragover');
    });
  });
  els.folderDropzone.addEventListener('drop', async (e) => {
    const { files, folderName } = await collectFilesFromDrop(e.dataTransfer);
    applyPickedFolderFiles(files, folderName);
  });

  // Single Video Dropzone (also auto-detects if a whole folder or multiple videos are dropped!)
  els.upVideoFile.addEventListener('change', () => {
    const file = els.upVideoFile.files[0];
    if (file) {
      state.selectedVideoFile = file;
      els.videoDropText.textContent = `✓ ${file.name} (${formatFileSize(file.size)})`;
      if (!$('upTitleKh').value) {
        $('upTitleKh').value = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      }
    }
  });

  ['dragenter', 'dragover'].forEach((ev) => {
    els.videoDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.videoDropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    els.videoDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.videoDropzone.classList.remove('dragover');
    });
  });
  els.videoDropzone.addEventListener('drop', async (e) => {
    const { files, folderName } = await collectFilesFromDrop(e.dataTransfer);
    const videos = files.filter((f) => CLIENT_VIDEO_EXTS.test(f.name));
    if (folderName || videos.length > 1) {
      applyPickedFolderFiles(files, folderName);
      return;
    }
    const file = videos[0] || files[0];
    if (file) {
      state.selectedVideoFile = file;
      els.videoDropText.textContent = `✓ ${file.name} (${formatFileSize(file.size)})`;
      if (!$('upTitleKh').value) {
        $('upTitleKh').value = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      }
    }
  });

  // Custom Dark Poster Picker Live Preview
  els.upPosterFile.addEventListener('change', () => {
    const file = els.upPosterFile.files[0];
    if (file) {
      els.posterDropText.textContent = `✓ ${file.name}`;
      const objectUrl = URL.createObjectURL(file);
      els.posterPreviewImg.src = objectUrl;
      els.posterPreviewImg.hidden = false;
    }
  });

  els.upPosterUrl.addEventListener('input', () => {
    const val = els.upPosterUrl.value.trim();
    if (val && /^https?:\/\//i.test(val)) {
      els.posterPreviewImg.src = val;
      els.posterPreviewImg.hidden = false;
    } else if (!els.upPosterFile.files[0] && !state.selectedFolderPoster) {
      els.posterPreviewImg.hidden = true;
    }
  });

  // Multi-line URL counter (1 line = 1 episode!)
  $('upVideoUrl')?.addEventListener('input', () => {
    const lines = $('upVideoUrl')
      .value.split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (els.urlBatchSummary) {
      els.urlBatchSummary.hidden = lines.length <= 1;
      if (lines.length > 1) {
        els.urlBatchCount.textContent = `${lines.length} ${t('episodesWord')}`;
        $('upType').value = 'series';
        syncSeriesEp1Panel();
      }
    }
  });

  // Form submit
  els.uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.submitUploadBtn.disabled = true;

    try {
      let finalVideoUrl = '';
      let finalEmbedUrl = '';
      let uploadedEpisodes = [];

      if (state.uploadTab === 'folder') {
        if (!state.selectedFolderFiles.length) {
          showToast(state.lang === 'en' ? 'Please select or drop a series folder first!' : 'សូមជ្រើសរើស ឬ អូសថតរឿង (Folder) ជាមុនសិន!');
          els.submitUploadBtn.disabled = false;
          return;
        }
        els.uploadProgressWrap.hidden = false;
        const total = state.selectedFolderFiles.length;
        const markLastFinale = Boolean(els.folderMarkFinale?.checked);

        for (let i = 0; i < total; i++) {
          const file = state.selectedFolderFiles[i];
          const uploaded = await uploadBinaryWithProgress('/api/upload/video', file, (pct) => {
            const overall = Math.round(((i + pct / 100) / total) * 100);
            els.uploadProgressFill.style.width = `${overall}%`;
            els.uploadProgressLabel.textContent =
              state.lang === 'en'
                ? `EP ${i + 1}/${total} (${overall}%)`
                : `ភាគ ${i + 1}/${total} (${overall}%)`;
          });
          const epNum = i + 1;
          const isFinale = markLastFinale && i === total - 1;
          uploadedEpisodes.push({
            number: epNum,
            titleKh: isFinale ? `ភាគទី ${epNum} (ភាគបញ្ចប់)` : `ភាគទី ${epNum}`,
            title: isFinale ? `Episode ${epNum} (Finale)` : `Episode ${epNum}`,
            duration: $('upDuration').value.trim() || '45m',
            videoUrl: uploaded.url,
            backupUrl: '',
            embedUrl: '',
            isFinale,
            createdAt: new Date().toISOString(),
          });
        }
        finalVideoUrl = uploadedEpisodes[0]?.videoUrl || '';
      } else if (state.uploadTab === 'file') {
        if (!state.selectedVideoFile) {
          showToast(state.lang === 'en' ? 'Please pick a video file first!' : 'សូមជ្រើសរើសឯកសារវីដេអូជាមុនសិន!');
          els.submitUploadBtn.disabled = false;
          return;
        }
        els.uploadProgressWrap.hidden = false;
        const uploaded = await uploadBinaryWithProgress('/api/upload/video', state.selectedVideoFile, (pct) => {
          els.uploadProgressFill.style.width = `${pct}%`;
          els.uploadProgressLabel.textContent = `${pct}%`;
        });
        finalVideoUrl = uploaded.url;
      } else {
        const rawLines = $('upVideoUrl')
          .value.split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        if (!rawLines.length) {
          showToast(state.lang === 'en' ? 'Please paste at least one video URL!' : 'សូមបញ្ចូលតំណវីដេអូយ៉ាងតិច ១ ជាមុនសិន!');
          els.submitUploadBtn.disabled = false;
          return;
        }
        if (rawLines.length === 1) {
          const parsed = convertToEmbedIfNeeded(rawLines[0]);
          if (parsed.isEmbed) finalEmbedUrl = parsed.url;
          else finalVideoUrl = parsed.url;
        } else {
          const markLastFinale = Boolean(els.urlMarkFinale?.checked);
          rawLines.forEach((line, idx) => {
            const parsed = convertToEmbedIfNeeded(line);
            const epNum = idx + 1;
            const isFinale = markLastFinale && idx === rawLines.length - 1;
            uploadedEpisodes.push({
              number: epNum,
              titleKh: isFinale ? `ភាគទី ${epNum} (ភាគបញ្ចប់)` : `ភាគទី ${epNum}`,
              title: isFinale ? `Episode ${epNum} (Finale)` : `Episode ${epNum}`,
              duration: $('upDuration').value.trim() || '45m',
              videoUrl: parsed.isEmbed ? '' : parsed.url,
              backupUrl: '',
              embedUrl: parsed.isEmbed ? parsed.url : '',
              isFinale,
              createdAt: new Date().toISOString(),
            });
          });
          finalVideoUrl = uploadedEpisodes[0]?.videoUrl || '';
          finalEmbedUrl = uploadedEpisodes[0]?.embedUrl || '';
        }
      }

      let posterUrl = $('upPosterUrl').value.trim();
      const posterFile = els.upPosterFile.files[0] || (state.uploadTab === 'folder' ? state.selectedFolderPoster : null);
      if (posterFile) {
        const uploadedPoster = await uploadBinaryWithProgress('/api/upload/poster', posterFile);
        posterUrl = uploadedPoster.url;
      }
      if (!posterUrl) {
        const fallbackPosters = [
          '/assets/posters/angkor-shadow.jpg',
          '/assets/posters/neon-horizon.jpg',
          '/assets/posters/starlight-odyssey.jpg',
          '/assets/posters/sky-citadel.jpg',
        ];
        posterUrl = fallbackPosters[Math.floor(Math.random() * fallbackPosters.length)];
      }

      const payload = {
        titleKh: $('upTitleKh').value.trim(),
        title: $('upTitleEn').value.trim() || $('upTitleKh').value.trim(),
        type: state.uploadTab === 'folder' || uploadedEpisodes.length > 1 ? 'series' : $('upType').value,
        year: Number($('upYear').value) || new Date().getFullYear(),
        quality: $('upQuality').value,
        genres: $('upGenres').value.trim() || 'សកម្មភាព, ផ្សងព្រេង',
        duration: $('upDuration').value.trim() || ($('upType').value === 'series' || $('upType').value === 'anime' || state.uploadTab === 'folder' ? '45m' : '1h 55m'),
        firstEpisodeTitle: $('upEp1Title')?.value.trim() || '',
        isFinale: Boolean($('upIsFinale')?.checked),
        episodes: uploadedEpisodes,
        synopsisKh: $('upSynopsis').value.trim(),
        synopsisEn: $('upSynopsis').value.trim(),
        poster: posterUrl,
        backdrop: posterUrl,
        videoUrl: finalVideoUrl,
        embedUrl: finalEmbedUrl,
      };

      const res = await fetch('/api/movies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save movie');

      await loadData();
      closeUploadModal();
      renderAll();
      showToast(t('toastMovieAdded'));
      if (data.movie) openWatchView(data.movie);
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      els.submitUploadBtn.disabled = false;
    }
  });
}

// ==================== ADD / MANAGE EPISODES MODAL ====================
function openEpisodeModal(movie) {
  if (!state.isAdmin) {
    openAdminLoginModal();
    return;
  }
  const latest = state.movies.find((m) => m.id === movie.id) || movie;
  state.episodeTargetMovie = latest;
  state.selectedEpVideoFile = null;

  els.episodeForm.reset();
  els.epVideoDropText.textContent = t('dropVideoText');
  els.epUploadProgressWrap.hidden = true;
  els.epUploadProgressFill.style.width = '0%';

  els.epModalPoster.src = latest.poster;
  const epCount = latest.episodes?.length || 0;
  const effectiveCount = epCount > 0 ? epCount : (latest.videoUrl || latest.embedUrl ? 1 : 0);
  const nextEpNum = effectiveCount + 1;

  els.epModalMovieSubtitle.textContent = `${getMovieTitle(latest)} • ${effectiveCount} ${t('episodesWord')}`;
  els.epNumberInput.value = String(nextEpNum);
  els.epTitleKhInput.placeholder = state.lang === 'en' ? `e.g. Episode ${nextEpNum}` : `ឧ. ភាគទី ${nextEpNum}`;
  els.epTitleEnInput.placeholder = `e.g. Episode ${nextEpNum}`;

  const defaultEpTab = state.runtime?.isCloudEphemeral && !state.runtime?.r2StorageEnabled ? 'url' : 'file';
  state.epUploadTab = defaultEpTab;
  document.querySelectorAll('.ep-upload-tab').forEach((b) => b.classList.toggle('active', b.dataset.epTab === defaultEpTab));
  els.epTabPanelFile.hidden = defaultEpTab !== 'file';
  els.epTabPanelUrl.hidden = defaultEpTab !== 'url';
  renderCloudSyncNotice(els.epCloudNotice, defaultEpTab);

  renderEpisodeManagerList();
  els.episodeModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeEpisodeModal() {
  els.episodeModal.hidden = true;
  document.body.style.overflow = '';
  state.episodeTargetMovie = null;
}

function renderEpisodeManagerList() {
  const movie = state.episodeTargetMovie;
  const episodes = movie?.episodes || [];
  els.epManageSection.hidden = episodes.length === 0;
  els.epManageCount.textContent = `${episodes.length} ${t('episodesWord')}`;
  if (!episodes.length) return;

  els.epManageList.innerHTML = episodes
    .map(
      (ep, idx) => `
      <div class="ep-manage-row">
        <div class="ep-manage-info">
          <span class="ep-manage-badge">EP ${ep.number || idx + 1}</span>
          <span class="ep-manage-title">${escapeHtml(getEpisodeTitle(ep, idx))}</span>
          ${ep.isFinale ? `<span class="ep-finale-tag">${escapeHtml(t('finaleTag'))}</span>` : ''}
        </div>
        <div class="ep-manage-actions">
          <button type="button" class="ep-icon-btn" data-play-ep="${idx}" title="${escapeHtml(t('watchNow'))}" aria-label="Play episode">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <button type="button" class="ep-icon-btn danger" data-del-ep="${idx}" title="Delete" aria-label="Delete episode">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
    `
    )
    .join('');

  els.epManageList.querySelectorAll('[data-play-ep]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.playEp);
      const target = state.episodeTargetMovie;
      closeEpisodeModal();
      if (target) openWatchView(target, idx);
    });
  });

  els.epManageList.querySelectorAll('[data-del-ep]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = Number(btn.dataset.delEp);
      const target = state.episodeTargetMovie;
      if (!target) return;
      try {
        const res = await fetch(`/api/movies/${encodeURIComponent(target.id)}/episodes/${idx}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to delete episode');

        await loadData();
        const refreshed = state.movies.find((m) => m.id === target.id) || data.movie;
        state.episodeTargetMovie = refreshed;
        if (state.currentMovie?.id === refreshed.id) {
          state.currentMovie = refreshed;
          state.currentEpisodeIndex = Math.min(state.currentEpisodeIndex, Math.max(0, (refreshed.episodes?.length || 1) - 1));
          if (!els.watchView.hidden) renderWatchDetails();
        }
        renderAll();
        openEpisodeModal(refreshed);
        showToast(t('toastEpisodeDeleted'));
      } catch (err) {
        showToast(`Error: ${err.message}`);
      }
    });
  });
}

function setupEpisodeModal() {
  els.closeEpisodeModal.addEventListener('click', closeEpisodeModal);
  els.cancelEpisodeBtn.addEventListener('click', closeEpisodeModal);
  els.episodeModal.addEventListener('click', (e) => {
    if (e.target === els.episodeModal) closeEpisodeModal();
  });

  document.querySelectorAll('.ep-upload-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.epUploadTab = tab.dataset.epTab;
      document.querySelectorAll('.ep-upload-tab').forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      els.epTabPanelFile.hidden = state.epUploadTab !== 'file';
      els.epTabPanelUrl.hidden = state.epUploadTab !== 'url';
      renderCloudSyncNotice(els.epCloudNotice, state.epUploadTab);
    });
  });

  els.epVideoFile.addEventListener('change', () => {
    const file = els.epVideoFile.files[0];
    if (file) {
      state.selectedEpVideoFile = file;
      els.epVideoDropText.textContent = `✓ ${file.name} (${formatFileSize(file.size)})`;
    }
  });

  ['dragenter', 'dragover'].forEach((ev) => {
    els.epVideoDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.epVideoDropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    els.epVideoDropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      els.epVideoDropzone.classList.remove('dragover');
    });
  });
  els.epVideoDropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      state.selectedEpVideoFile = file;
      els.epVideoDropText.textContent = `✓ ${file.name} (${formatFileSize(file.size)})`;
    }
  });

  els.episodeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const movie = state.episodeTargetMovie;
    if (!movie) return;
    els.submitEpisodeBtn.disabled = true;

    try {
      let finalVideoUrl = '';
      let finalEmbedUrl = '';

      if (state.epUploadTab === 'file') {
        if (!state.selectedEpVideoFile) {
          showToast(state.lang === 'en' ? 'Please pick a video file first!' : 'សូមជ្រើសរើសឯកសារវីដេអូជាមុនសិន!');
          els.submitEpisodeBtn.disabled = false;
          return;
        }
        els.epUploadProgressWrap.hidden = false;
        const uploaded = await uploadBinaryWithProgress('/api/upload/video', state.selectedEpVideoFile, (pct) => {
          els.epUploadProgressFill.style.width = `${pct}%`;
          els.epUploadProgressLabel.textContent = `${pct}%`;
        });
        finalVideoUrl = uploaded.url;
      } else {
        const rawUrl = els.epVideoUrlInput.value.trim();
        if (!rawUrl) {
          showToast(state.lang === 'en' ? 'Please paste a video URL!' : 'សូមបញ្ចូលតំណវីដេអូជាមុនសិន!');
          els.submitEpisodeBtn.disabled = false;
          return;
        }
        const parsed = convertToEmbedIfNeeded(rawUrl);
        if (parsed.isEmbed) finalEmbedUrl = parsed.url;
        else finalVideoUrl = parsed.url;
      }

      const payload = {
        number: Number(els.epNumberInput.value) || (movie.episodes?.length || 0) + 1,
        titleKh: els.epTitleKhInput.value.trim(),
        title: els.epTitleEnInput.value.trim(),
        duration: els.epDurationInput.value.trim() || '45m',
        isFinale: Boolean(els.epIsFinaleInput.checked),
        videoUrl: finalVideoUrl,
        embedUrl: finalEmbedUrl,
      };

      const res = await fetch(`/api/movies/${encodeURIComponent(movie.id)}/episodes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add episode');

      await loadData();
      const updated = state.movies.find((m) => m.id === movie.id) || data.movie;
      if (state.currentMovie?.id === updated.id) {
        state.currentMovie = updated;
        if (!els.watchView.hidden) {
          renderWatchDetails();
        }
      }
      renderAll();
      // Keep modal open & auto-increment to next episode so user can add EP 2, 3... up to Finale effortlessly
      openEpisodeModal(updated);
      showToast(t('toastEpisodeAdded'));
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      els.submitEpisodeBtn.disabled = false;
    }
  });
}

// ==================== OWNER AUTHENTICATION ====================
function openAdminLoginModal() {
  els.adminLoginForm.reset();
  els.adminLoginError.hidden = true;
  els.adminLoginError.textContent = '';
  els.adminLoginModal.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => els.adminPasswordInput?.focus(), 60);
}

function closeAdminLoginModal() {
  els.adminLoginModal.hidden = true;
  document.body.style.overflow = '';
}

function setupAdminAuth() {
  els.openAdminLoginBtn?.addEventListener('click', openAdminLoginModal);
  els.closeAdminLoginModal?.addEventListener('click', closeAdminLoginModal);
  els.cancelAdminLoginBtn?.addEventListener('click', closeAdminLoginModal);
  els.adminLoginModal?.addEventListener('click', (e) => {
    if (e.target === els.adminLoginModal) closeAdminLoginModal();
  });

  els.adminLoginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.submitAdminLoginBtn.disabled = true;
    els.adminLoginError.hidden = true;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: els.adminPasswordInput.value }),
      });
      const data = await res.json();
      if (!res.ok) {
        els.adminLoginError.textContent = data.error || 'Invalid password';
        els.adminLoginError.hidden = false;
        els.adminPasswordInput.select();
        return;
      }

      await loadData();
      closeAdminLoginModal();
      renderAll();
      if (state.currentMovie && !els.watchView.hidden) renderWatchDetails();
      showToast(t('toastOwnerLoggedIn'));
      if (location.pathname === '/admin') {
        history.replaceState(null, '', '/');
      }
    } catch {
      els.adminLoginError.textContent = 'Connection error. Please try again.';
      els.adminLoginError.hidden = false;
    } finally {
      els.submitAdminLoginBtn.disabled = false;
    }
  });

  els.adminLogoutBtn?.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    state.isAdmin = false;
    document.body.classList.remove('is-admin');
    if (state.activeView === 'local') setActiveView('home');
    await loadData();
    renderAll();
    showToast(t('toastOwnerLoggedOut'));
  });
}

// ==================== EDIT MOVIE MODAL (OWNER ONLY) ====================
function syncEditUrlCount() {
  if (!els.edEpisodeUrls || !els.edUrlCountPill) return;
  const lines = els.edEpisodeUrls.value
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  els.edUrlCountPill.textContent = `${lines.length} ${t('episodesWord')}`;
}

function openEditMovieModal(movie) {
  if (!state.isAdmin) {
    openAdminLoginModal();
    return;
  }
  const latest = state.movies.find((m) => m.id === movie.id) || movie;
  state.editTargetMovie = latest;

  els.editMovieForm.reset();
  $('edTitleKh').value = latest.titleKh || '';
  $('edTitleEn').value = latest.titleEn || '';
  $('edType').value = latest.type || 'series';
  $('edYear').value = String(latest.year || new Date().getFullYear());
  $('edQuality').value = ['4K UHD', 'FHD 1080p', 'HD 720p'].includes(latest.quality) ? latest.quality : 'FHD 1080p';
  $('edGenres').value = (latest.genres || []).join(', ');
  $('edDuration').value = latest.duration || '';
  $('edRating').value = String(latest.rating ?? 8.5);
  $('edPosterUrl').value = latest.poster || '';
  $('edFeatured').checked = Boolean(latest.featured);
  $('edCompleted').checked = isMovieCompleted(latest);
  $('edSynopsis').value = latest.synopsisKh || latest.synopsisEn || '';

  // Populate Bulk Episode URLs textarea (1 line = 1 episode)
  if (els.edEpisodeUrls) {
    const existingUrls =
      latest.episodes && latest.episodes.length > 0
        ? latest.episodes.map((ep) => ep.embedUrl || ep.videoUrl || '').filter(Boolean)
        : [latest.embedUrl || latest.videoUrl || ''].filter(Boolean);
    els.edEpisodeUrls.value = existingUrls.join('\n');
    els.edEpisodeUrls.dataset.initialValue = els.edEpisodeUrls.value;
    syncEditUrlCount();
  }

  els.edPosterDropText.textContent = t('choosePosterBtn');
  if (latest.poster) {
    els.edPosterPreviewImg.src = latest.poster;
    els.edPosterPreviewImg.hidden = false;
  } else {
    els.edPosterPreviewImg.hidden = true;
  }

  els.editMovieModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeEditMovieModal() {
  if (!els.editMovieModal) return;
  els.editMovieModal.hidden = true;
  document.body.style.overflow = '';
  state.editTargetMovie = null;
}

function setupEditMovieModal() {
  if (!els.editMovieModal || !els.editMovieForm) return;
  els.closeEditModal?.addEventListener('click', closeEditMovieModal);
  els.cancelEditBtn?.addEventListener('click', closeEditMovieModal);
  els.editMovieModal.addEventListener('click', (e) => {
    if (e.target === els.editMovieModal) closeEditMovieModal();
  });
  els.edEpisodeUrls?.addEventListener('input', syncEditUrlCount);

  els.edPosterFile?.addEventListener('change', () => {
    const file = els.edPosterFile.files[0];
    if (file) {
      els.edPosterDropText.textContent = `✓ ${file.name}`;
      els.edPosterPreviewImg.src = URL.createObjectURL(file);
      els.edPosterPreviewImg.hidden = false;
    }
  });

  els.edPosterUrl?.addEventListener('input', () => {
    const val = els.edPosterUrl.value.trim();
    if (val && (/^https?:\/\//i.test(val) || val.startsWith('/'))) {
      els.edPosterPreviewImg.src = val;
      els.edPosterPreviewImg.hidden = false;
    }
  });

  els.editMovieForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const target = state.editTargetMovie;
    if (!target) return;
    els.submitEditBtn.disabled = true;

    try {
      let posterUrl = els.edPosterUrl.value.trim() || target.poster;
      const posterFile = els.edPosterFile.files[0];
      if (posterFile) {
        const uploaded = await uploadBinaryWithProgress('/api/upload/poster', posterFile);
        posterUrl = uploaded.url;
      }

      const synopsis = $('edSynopsis').value.trim();
      const isCompleted = Boolean($('edCompleted').checked);
      const payload = {
        titleKh: $('edTitleKh').value.trim(),
        titleEn: $('edTitleEn').value.trim() || $('edTitleKh').value.trim(),
        type: $('edType').value,
        year: Number($('edYear').value) || target.year,
        quality: $('edQuality').value,
        genres: $('edGenres').value.trim(),
        duration: $('edDuration').value.trim(),
        rating: Number($('edRating').value) || target.rating,
        poster: posterUrl,
        backdrop: posterUrl,
        featured: Boolean($('edFeatured').checked),
        completed: isCompleted,
        synopsisKh: synopsis,
        synopsisEn: synopsis,
      };

      // Bulk Episode URLs update if modified
      let urlsUpdated = false;
      if (els.edEpisodeUrls && els.edEpisodeUrls.value !== els.edEpisodeUrls.dataset.initialValue) {
        const rawLines = els.edEpisodeUrls.value
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        if (rawLines.length === 1 && payload.type !== 'series' && payload.type !== 'anime') {
          const parsed = convertToEmbedIfNeeded(rawLines[0]);
          payload.videoUrl = parsed.isEmbed ? '' : parsed.url;
          payload.embedUrl = parsed.isEmbed ? parsed.url : '';
          payload.episodes = [];
          urlsUpdated = true;
        } else if (rawLines.length > 0) {
          const prevEps = target.episodes || [];
          const rebuilt = rawLines.map((line, idx) => {
            const parsed = convertToEmbedIfNeeded(line);
            const prev = prevEps[idx];
            const epNum = idx + 1;
            const isFinale = isCompleted && idx === rawLines.length - 1;
            return {
              number: epNum,
              titleKh: prev?.titleKh || (isFinale ? `ភាគទី ${epNum} (ភាគបញ្ចប់)` : `ភាគទី ${epNum}`),
              title: prev?.title || (isFinale ? `Episode ${epNum} (Finale)` : `Episode ${epNum}`),
              duration: prev?.duration || '45m',
              videoUrl: parsed.isEmbed ? '' : parsed.url,
              backupUrl: prev?.backupUrl || '',
              embedUrl: parsed.isEmbed ? parsed.url : '',
              isFinale,
              createdAt: prev?.createdAt || new Date().toISOString(),
            };
          });
          payload.episodes = rebuilt;
          payload.videoUrl = rebuilt[0]?.videoUrl || '';
          payload.embedUrl = rebuilt[0]?.embedUrl || '';
          if (rawLines.length > 1 && payload.type === 'movie') payload.type = 'series';
          urlsUpdated = true;
        }
      }

      const res = await fetch(`/api/movies/${encodeURIComponent(target.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update movie');

      await loadData();
      const updated = state.movies.find((m) => m.id === target.id) || data.movie;
      if (state.currentMovie?.id === updated.id) {
        state.currentMovie = updated;
        state.currentEpisodeIndex = Math.min(state.currentEpisodeIndex, Math.max(0, (updated.episodes?.length || 1) - 1));
        state.episodeRangePage = Math.floor(state.currentEpisodeIndex / 20);
        if (!els.watchView.hidden) {
          renderWatchDetails();
          if (urlsUpdated) loadCurrentSource(false);
        }
      }
      closeEditMovieModal();
      renderAll();
      showToast(t('toastMovieUpdated'));
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      els.submitEditBtn.disabled = false;
    }
  });
}

// ==================== REQUEST A MOVIE MODAL ====================
async function loadAndRenderRequests() {
  if (!els.requestsList) return;
  try {
    const res = await fetch('/api/requests');
    const data = await res.json();
    const list = data.requests || [];
    if (els.requestsCountPill) els.requestsCountPill.textContent = String(list.length);
    if (!list.length) {
      els.requestsList.innerHTML = `<p style="color:var(--text-muted);font-size:0.84rem;padding:6px 2px;">${
        state.lang === 'en' ? 'No movie requests yet. Be the first!' : 'មិនទាន់មានសំណើរឿងនៅឡើយទេ — សូមសរសេរឈ្មោះរឿងខាងលើ!'
      }</p>`;
      return;
    }
    els.requestsList.innerHTML = list
      .map(
        (r) => `
        <div class="request-item">
          <div class="request-item-main">
            <div class="request-item-title">${escapeHtml(r.title)}</div>
            <div class="request-item-meta">${escapeHtml(r.author || 'អ្នកទស្សនា')} • ${escapeHtml(formatDate(r.createdAt))}${r.note ? ` • ${escapeHtml(r.note)}` : ''}</div>
          </div>
          ${
            state.isAdmin
              ? `<button type="button" class="ep-icon-btn danger" data-del-req="${escapeHtml(r.id)}" title="Mark done / Delete">✕</button>`
              : ''
          }
        </div>
      `
      )
      .join('');

    els.requestsList.querySelectorAll('[data-del-req]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.delReq;
        await fetch(`/api/requests/${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
        loadAndRenderRequests();
      });
    });
  } catch {
    // ignore fetch error
  }
}

function openRequestModal(prefillTitle = '') {
  if (!els.requestModal) return;
  els.requestForm.reset();
  if (prefillTitle) els.reqTitleInput.value = prefillTitle;
  els.requestModal.hidden = false;
  document.body.style.overflow = 'hidden';
  loadAndRenderRequests();
  setTimeout(() => els.reqTitleInput?.focus(), 60);
}

function closeRequestModal() {
  if (!els.requestModal) return;
  els.requestModal.hidden = true;
  document.body.style.overflow = '';
}

function setupRequestModal() {
  if (!els.requestModal) return;
  els.openRequestNavBtn?.addEventListener('click', () => {
    els.navLinks.classList.remove('open');
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    openRequestModal();
  });
  els.footerRequestBtn?.addEventListener('click', () => openRequestModal());
  els.emptyRequestBtn?.addEventListener('click', () => openRequestModal(state.searchQuery.trim()));
  els.closeRequestModal?.addEventListener('click', closeRequestModal);
  els.cancelRequestBtn?.addEventListener('click', closeRequestModal);
  els.requestModal.addEventListener('click', (e) => {
    if (e.target === els.requestModal) closeRequestModal();
  });

  els.requestForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = els.reqTitleInput.value.trim();
    if (!title) return;
    els.submitRequestBtn.disabled = true;
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          author: els.reqAuthorInput.value.trim(),
          note: els.reqNoteInput.value.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit request');
      els.requestForm.reset();
      showToast(t('toastRequestSent'));
      loadAndRenderRequests();
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      els.submitRequestBtn.disabled = false;
    }
  });
}

// ==================== VIP UPGRADE & OWNER VIP MANAGER ====================
function openVipModal() {
  if (!els.vipModal) return;
  const vip = state.vip || {};
  const s = vip.settings || {};

  if (els.vipPriceMonthly) els.vipPriceMonthly.textContent = s.priceMonthly || '$2 / 8,000៛';
  if (els.vipPriceQuarterly) els.vipPriceQuarterly.textContent = s.priceQuarterly || '$5 / 20,000៛';
  if (els.vipPriceYearly) els.vipPriceYearly.textContent = s.priceYearly || '$15 / 60,000៛';
  if (els.vipPaymentNote) {
    els.vipPaymentNote.textContent =
      s.paymentNoteKh || 'ទាក់ទងទិញកូដ VIP តាម Facebook Page រួចបញ្ចូលកូដខាងក្រោមដើម្បីបើកគ្រប់ភាគភ្លាមៗ!';
  }

  if (els.vipQrWrap && els.vipQrImg) {
    if (s.qrImageUrl) {
      els.vipQrImg.src = s.qrImageUrl;
      els.vipQrWrap.hidden = false;
    } else {
      els.vipQrWrap.hidden = true;
    }
  }
  if (els.vipContactFb) {
    els.vipContactFb.href = s.facebookUrl || 'https://www.facebook.com/profile.php?id=61597156335354';
    els.vipContactFb.hidden = !els.vipContactFb.href;
  }
  if (els.vipContactTg) {
    if (s.telegramUrl) {
      els.vipContactTg.href = s.telegramUrl;
      els.vipContactTg.hidden = false;
    } else {
      els.vipContactTg.hidden = true;
    }
  }
  if (els.vipContactPhone) {
    if (s.phone) {
      els.vipContactPhone.textContent = `📞 ${s.phone}`;
      els.vipContactPhone.hidden = false;
    } else {
      els.vipContactPhone.hidden = true;
    }
  }

  const isMemberVip = Boolean(vip.active && !state.isAdmin);
  if (els.vipActiveBanner) {
    els.vipActiveBanner.hidden = !isMemberVip;
    if (isMemberVip && els.vipActiveInfo) {
      const expText = vip.expiresAt
        ? (state.lang === 'en' ? `Valid until ${formatDate(new Date(vip.expiresAt).toISOString())}` : `សុពលភាពដល់៖ ${formatDate(new Date(vip.expiresAt).toISOString())}`)
        : (state.lang === 'en' ? 'Lifetime VIP Access' : 'សុពលភាព៖ អចិន្ត្រៃយ៍ (Lifetime)');
      els.vipActiveInfo.textContent = `${vip.label || 'VIP'} (${vip.code}) • ${expText}`;
    }
  }

  if (els.vipActivateError) els.vipActivateError.hidden = true;
  if (els.vipCodeInput) els.vipCodeInput.value = '';
  els.vipModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeVipModal() {
  if (!els.vipModal) return;
  els.vipModal.hidden = true;
  document.body.style.overflow = '';
}

function setupVipModal() {
  els.openVipBtn?.addEventListener('click', openVipModal);
  els.vipLockOpenModalBtn?.addEventListener('click', openVipModal);
  els.vipLockBackFreeBtn?.addEventListener('click', () => {
    state.currentEpisodeIndex = 0;
    state.episodeRangePage = 0;
    state.currentServerIndex = 0;
    renderWatchDetails();
    loadCurrentSource(false);
  });
  els.closeVipModal?.addEventListener('click', closeVipModal);
  els.vipModal?.addEventListener('click', (e) => {
    if (e.target === els.vipModal) closeVipModal();
  });

  els.vipActivateForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = els.vipCodeInput.value.trim();
    if (!code) return;
    els.submitVipCodeBtn.disabled = true;
    els.vipActivateError.hidden = true;

    try {
      const res = await fetch('/api/vip/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        els.vipActivateError.textContent = data.error || 'Invalid VIP code';
        els.vipActivateError.hidden = false;
        return;
      }

      await loadData();
      // Refresh currently open movie from newly unlocked catalog!
      if (state.currentMovie) {
        const fresh = state.movies.find((m) => m.id === state.currentMovie.id);
        if (fresh) state.currentMovie = fresh;
      }
      closeVipModal();
      renderAll();
      if (state.currentMovie && !els.watchView.hidden) {
        renderWatchDetails();
        loadCurrentSource(false);
      }
      showToast(t('toastVipActivated'));
    } catch {
      els.vipActivateError.textContent = 'Connection error. Please try again.';
      els.vipActivateError.hidden = false;
    } finally {
      els.submitVipCodeBtn.disabled = false;
    }
  });

  els.vipLogoutBtn?.addEventListener('click', async () => {
    await fetch('/api/vip/logout', { method: 'POST' }).catch(() => {});
    await loadData();
    if (state.currentMovie) {
      const fresh = state.movies.find((m) => m.id === state.currentMovie.id);
      if (fresh) state.currentMovie = fresh;
    }
    closeVipModal();
    renderAll();
    if (state.currentMovie && !els.watchView.hidden) {
      renderWatchDetails();
      loadCurrentSource(false);
    }
    showToast(t('toastVipLoggedOut'));
  });
}

function renderVipAdminCodes(vipData) {
  if (!els.vipCodesList) return;
  const codes = vipData?.codes || [];
  if (els.vipCodesCount) els.vipCodesCount.textContent = String(codes.length);
  if (!codes.length) {
    els.vipCodesList.innerHTML = '<p style="color:var(--text-muted);font-size:0.84rem;">មិនទាន់មានកូដ VIP នៅឡើយទេ — ចុច «+ បង្កើតកូដ VIP» ខាងលើដើម្បីបង្កើតជូនអតិថិជន!</p>';
    return;
  }

  els.vipCodesList.innerHTML = codes
    .map((c) => {
      const expired = c.expiresAt && Date.now() > new Date(c.expiresAt).getTime();
      const statusText = expired
        ? 'ផុតកំណត់'
        : c.activatedAt
          ? (c.expiresAt ? `សកម្មដល់ ${formatDate(c.expiresAt)}` : 'សកម្ម (អចិន្ត្រៃយ៍)')
          : `រង់ចាំប្រើ (${c.durationDays > 0 ? `${c.durationDays} ថ្ងៃ` : 'អចិន្ត្រៃយ៍'})`;
      return `
        <div class="request-item">
          <div class="request-item-main">
            <div class="request-item-title"><code>${escapeHtml(c.code)}</code> — ${escapeHtml(c.label || 'VIP')}</div>
            <div class="request-item-meta">${escapeHtml(statusText)} • ប្រើ ${c.usedCount || 0} ដង</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="ep-icon-btn" data-copy-vip="${escapeHtml(c.code)}" title="Copy Code">📋</button>
            <button type="button" class="ep-icon-btn danger" data-del-vip="${escapeHtml(c.code)}" title="Revoke / Delete">✕</button>
          </div>
        </div>
      `;
    })
    .join('');

  els.vipCodesList.querySelectorAll('[data-copy-vip]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.copyVip;
      try {
        await navigator.clipboard.writeText(code);
        showToast(`បានចម្លងកូដ VIP៖ ${code}`);
      } catch {
        showToast(code);
      }
    });
  });

  els.vipCodesList.querySelectorAll('[data-del-vip]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.dataset.delVip;
      const res = await fetch(`/api/vip/codes/${encodeURIComponent(code)}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.vipData) renderVipAdminCodes(data.vipData);
      showToast(`បានលុបកូដ VIP៖ ${code}`);
    });
  });
}

async function openVipAdminModal() {
  if (!state.isAdmin) {
    openAdminLoginModal();
    return;
  }
  if (!els.vipAdminModal) return;
  els.vipGeneratedResult.hidden = true;
  els.vipAdminModal.hidden = false;
  document.body.style.overflow = 'hidden';

  try {
    const res = await fetch('/api/vip/admin');
    const vipData = await res.json();
    renderVipAdminCodes(vipData);
    const s = vipData.settings || {};
    $('vipSetFreeEps').value = String(vipData.freeEpisodes ?? 2);
    $('vipSetMonthly').value = s.priceMonthly || '';
    $('vipSetQuarterly').value = s.priceQuarterly || '';
    $('vipSetYearly').value = s.priceYearly || '';
    $('vipSetTg').value = s.telegramUrl || '';
    $('vipSetPhone').value = s.phone || '';
    $('vipSetQrUrl').value = s.qrImageUrl || '';
    $('vipSetNote').value = s.paymentNoteKh || '';
  } catch {
    showToast('Failed to load VIP data');
  }
}

function closeVipAdminModal() {
  if (!els.vipAdminModal) return;
  els.vipAdminModal.hidden = true;
  document.body.style.overflow = '';
}

function setupVipAdminModal() {
  els.openVipAdminBtn?.addEventListener('click', openVipAdminModal);
  els.footerVipAdminBtn?.addEventListener('click', openVipAdminModal);
  els.closeVipAdminModal?.addEventListener('click', closeVipAdminModal);
  els.cancelVipAdminBtn?.addEventListener('click', closeVipAdminModal);
  els.vipAdminModal?.addEventListener('click', (e) => {
    if (e.target === els.vipAdminModal) closeVipAdminModal();
  });

  els.vipGenForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.vipGenBtn.disabled = true;
    try {
      const res = await fetch('/api/vip/codes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          label: $('vipGenLabel').value.trim(),
          durationDays: Number($('vipGenDays').value),
          code: $('vipGenCustomCode').value.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create code');
      els.vipGenForm.reset();
      $('vipGenDays').value = '30';
      if (data.vipData) renderVipAdminCodes(data.vipData);
      if (data.item?.code) {
        els.vipGeneratedResult.hidden = false;
        els.vipGeneratedResult.innerHTML = `<span>${escapeHtml(data.item.code)}</span><button type="button" class="btn btn-glass btn-sm" id="copyNewVipBtn">Copy</button>`;
        $('copyNewVipBtn')?.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(data.item.code);
            showToast(`បានចម្លងកូដ VIP៖ ${data.item.code}`);
          } catch {
            showToast(data.item.code);
          }
        });
      }
      showToast('បានបង្កើតកូដ VIP ថ្មីជោគជ័យ!');
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      els.vipGenBtn.disabled = false;
    }
  });

  els.vipSettingsForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    els.vipSaveSettingsBtn.disabled = true;
    try {
      let qrUrl = $('vipSetQrUrl').value.trim();
      const qrFile = $('vipSetQrFile')?.files?.[0];
      if (qrFile) {
        const uploaded = await uploadBinaryWithProgress('/api/upload/poster', qrFile);
        qrUrl = uploaded.url;
        $('vipSetQrUrl').value = qrUrl;
      }
      const res = await fetch('/api/vip/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          freeEpisodes: Number($('vipSetFreeEps').value),
          priceMonthly: $('vipSetMonthly').value.trim(),
          priceQuarterly: $('vipSetQuarterly').value.trim(),
          priceYearly: $('vipSetYearly').value.trim(),
          telegramUrl: $('vipSetTg').value.trim(),
          phone: $('vipSetPhone').value.trim(),
          qrImageUrl: qrUrl,
          paymentNoteKh: $('vipSetNote').value.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save VIP settings');
      await loadData();
      renderAll();
      showToast('បានរក្សាទុកការកំណត់ VIP ដោយជោគជ័យ!');
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      els.vipSaveSettingsBtn.disabled = false;
    }
  });
}

// ==================== GLOBAL EVENTS & INIT ====================
function setupNavigationAndEvents() {
  window.addEventListener('scroll', () => {
    els.navbar.classList.toggle('scrolled', window.scrollY > 24);
    if (els.backToTopBtn) {
      els.backToTopBtn.hidden = window.scrollY < 450;
    }
  });

  els.backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('resize', () => {
    updateCarouselNavVisibility(els.continueRow, els.continueNavBtns);
    updateCarouselNavVisibility(els.trendingRow, els.trendingNavBtns);
  });

  const goHome = (e) => {
    e?.preventDefault();
    if (!els.watchView.hidden) exitWatchView();
    state.searchQuery = '';
    els.searchInput.value = '';
    setActiveView('home');
  };

  $('brandHome').addEventListener('click', goHome);
  $('footerBrandHome')?.addEventListener('click', goHome);

  els.navLinks.querySelectorAll('.nav-link[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!els.watchView.hidden) exitWatchView();
      setActiveView(btn.dataset.view);
      els.navLinks.classList.remove('open');
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('[data-footer-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!els.watchView.hidden) exitWatchView();
      setActiveView(btn.dataset.footerView);
    });
  });

  els.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = els.navLinks.classList.toggle('open');
    els.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Search with instant dropdown
  els.searchInput.addEventListener('input', () => {
    state.searchQuery = els.searchInput.value;
    state.currentPage = 1;
    if (!els.watchView.hidden) exitWatchView();
    renderCatalogGrid();
    renderContinueWatching();
    renderKhmerClassics();
    renderTrending();

    const q = state.searchQuery.trim().toLowerCase();
    if (!q) {
      els.searchDropdown.hidden = true;
      return;
    }
    const matches = state.movies
      .filter((m) =>
        `${m.titleKh} ${m.titleEn} ${(m.genres || []).join(' ')} ${(m.genres || []).map((g) => GENRE_EN[g] || '').join(' ')}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);

    if (!matches.length) {
      els.searchDropdown.hidden = true;
      return;
    }

    els.searchDropdown.innerHTML = matches
      .map(
        (m) => `
        <div class="search-item" data-mid="${escapeHtml(m.id)}">
          <img src="${escapeHtml(m.poster)}" alt="" />
          <div class="search-item-info">
            <div class="search-item-title">${escapeHtml(getMovieTitle(m))}</div>
            <div class="search-item-meta">★ ${Number(m.rating).toFixed(1)} • ${m.year} • ${escapeHtml(localizeQuality(m.quality))}</div>
          </div>
        </div>
      `
      )
      .join('');
    els.searchDropdown.hidden = false;

    els.searchDropdown.querySelectorAll('.search-item').forEach((el) => {
      el.addEventListener('click', () => {
        const movie = state.movies.find((m) => m.id === el.dataset.mid);
        els.searchDropdown.hidden = true;
        if (movie) openDetailModal(movie);
      });
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#searchBox') && !e.target.closest('#mobileSearchToggleBtn') && !e.target.closest('#mobileBottomSearchBtn')) {
      els.searchDropdown.hidden = true;
      els.searchBox.classList.remove('mobile-open');
    }
    if (!e.target.closest('.ctrl-menu-wrap')) {
      els.subtitleMenu.hidden = true;
      els.speedMenu.hidden = true;
    }
  });

  // Language switches (Catalog + Watch bar)
  els.langToggle.addEventListener('click', toggleLanguage);
  els.watchLangToggle?.addEventListener('click', toggleLanguage);

  // Hero arrows
  els.heroPrev.addEventListener('click', () => {
    const list = getFeaturedMovies();
    state.heroIndex = (state.heroIndex - 1 + list.length) % list.length;
    renderHero(true);
    resetHeroAutoplay();
  });
  els.heroNext.addEventListener('click', () => {
    const list = getFeaturedMovies();
    state.heroIndex = (state.heroIndex + 1) % list.length;
    renderHero(true);
    resetHeroAutoplay();
  });

  // Carousel scroll buttons
  document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = $(btn.dataset.scrollTarget);
      const dir = Number(btn.dataset.dir);
      target?.scrollBy({ left: dir * 580, behavior: 'smooth' });
    });
  });

  // Filters, Sort & reset
  els.yearFilterSelect?.addEventListener('change', () => {
    state.activeYear = els.yearFilterSelect.value;
    state.currentPage = 1;
    renderCatalogGrid();
  });
  els.statusFilterSelect?.addEventListener('change', () => {
    state.activeStatus = els.statusFilterSelect.value;
    state.currentPage = 1;
    renderCatalogGrid();
  });
  els.sortSelect.addEventListener('change', () => {
    state.sortBy = els.sortSelect.value;
    state.currentPage = 1;
    renderCatalogGrid();
  });
  els.emptyResetBtn.addEventListener('click', () => {
    state.activeGenre = 'ALL';
    state.activeYear = 'ALL';
    state.activeStatus = 'ALL';
    state.currentPage = 1;
    if (els.yearFilterSelect) els.yearFilterSelect.value = 'ALL';
    if (els.statusFilterSelect) els.statusFilterSelect.value = 'ALL';
    state.searchQuery = '';
    els.searchInput.value = '';
    setActiveView('home');
  });

  // Clear history
  els.clearHistoryBtn.addEventListener('click', () => {
    state.userState.history = {};
    persistUserState();
    renderContinueWatching();
    renderHero(false);
    showToast(t('toastHistoryCleared'));
  });

  // View all Khmer classics shortcut
  els.viewAllKhmerBtn?.addEventListener('click', () => {
    setActiveView('khmer-classic');
  });

  // Refresh local videos
  els.refreshLocalBtn.addEventListener('click', async () => {
    await loadData();
    renderLocalVideos();
    showToast(state.lang === 'en' ? 'Local library refreshed!' : 'បានធ្វើបច្ចុប្បន្នភាពបណ្ណាល័យវីដេអូ!');
  });

  // Detail modal close
  els.closeDetailModal.addEventListener('click', closeDetailModal);
  els.detailModal.addEventListener('click', (e) => {
    if (e.target === els.detailModal) closeDetailModal();
  });

  // Watch view buttons
  els.backToCatalogBtn.addEventListener('click', exitWatchView);
  els.watchSaveBtn.addEventListener('click', () => {
    if (state.currentMovie) toggleWatchlist(state.currentMovie.id);
  });

  els.watchLikeBtn.addEventListener('click', async () => {
    const movie = state.currentMovie;
    if (!movie) return;
    const idx = state.userState.likes.indexOf(movie.id);
    const liked = idx === -1;
    if (liked) state.userState.likes.push(movie.id);
    else state.userState.likes.splice(idx, 1);
    persistUserState();

    movie.likes = Math.max(0, (movie.likes || 0) + (liked ? 1 : -1));
    els.watchLikeBtn.classList.toggle('is-active', liked);
    els.watchLikesCount.textContent = formatViews(movie.likes);

    if (!movie.id.startsWith('local-')) {
      fetch(`/api/movies/${encodeURIComponent(movie.id)}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ liked }),
      }).catch(() => {});
    }
  });

  els.watchShareBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(t('toastLinkCopied'));
    } catch {
      showToast(window.location.href);
    }
  });

  els.watchShareFbBtn?.addEventListener('click', () => {
    const shareUrl = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank', 'noopener,noreferrer,width=640,height=520');
  });

  els.watchShareTgBtn?.addEventListener('click', () => {
    const shareUrl = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(state.currentMovie ? `🎬 ${getMovieTitle(state.currentMovie)} — KinoKH` : 'KinoKH');
    window.open(`https://t.me/share/url?url=${shareUrl}&text=${title}`, '_blank', 'noopener,noreferrer,width=640,height=520');
  });

  const openCurrentMovieEpisodeModal = () => {
    if (state.currentMovie && !state.currentMovie.id.startsWith('local-')) {
      openEpisodeModal(state.currentMovie);
    }
  };
  els.watchAddEpisodeBtn?.addEventListener('click', openCurrentMovieEpisodeModal);
  els.panelAddEpisodeBtn?.addEventListener('click', openCurrentMovieEpisodeModal);
  els.watchEditBtn?.addEventListener('click', () => {
    if (state.currentMovie && !state.currentMovie.id.startsWith('local-')) {
      openEditMovieModal(state.currentMovie);
    }
  });

  // Comment star picker & form
  els.starPicker.querySelectorAll('.star-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCommentRating = Number(btn.dataset.star);
      els.starPicker.querySelectorAll('.star-btn').forEach((s) => {
        s.classList.toggle('active', Number(s.dataset.star) <= state.selectedCommentRating);
      });
    });
  });

  els.commentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const movie = state.currentMovie;
    if (!movie || movie.id.startsWith('local-')) return;
    const text = els.commentText.value.trim();
    if (!text) return;

    const payload = {
      author: els.commentAuthor.value.trim() || (state.lang === 'en' ? 'Movie Fan' : 'អ្នកគាំទ្រភាពយន្ត'),
      rating: state.selectedCommentRating,
      text,
    };

    try {
      const res = await fetch(`/api/movies/${encodeURIComponent(movie.id)}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.comments) {
        movie.comments = data.comments;
        renderComments();
        els.commentText.value = '';
        showToast(t('toastCommentSaved'));
      }
    } catch {
      showToast('Failed to post comment');
    }
  });
}

function setActiveView(view) {
  state.activeView = view;
  state.currentPage = 1;
  els.navLinks.querySelectorAll('.nav-link').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });
  els.mobileBottomNav?.querySelectorAll('[data-mob-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.mobView === view);
  });
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== ANDROID APP / PWA INSTALL & MOBILE UX ====================
let deferredInstallPrompt = null;

function isStandaloneApp() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true ||
    navigator.userAgent.includes('KinoKHApp/')
  );
}

function openAndroidAppModal() {
  if (!els.androidAppModal) return;
  const installed = isStandaloneApp();
  if (els.androidAlreadyInstalledBox) els.androidAlreadyInstalledBox.hidden = !installed;
  if (els.downloadApkBtn) els.downloadApkBtn.hidden = installed;
  if (els.installAndroidNowBtn) els.installAndroidNowBtn.hidden = installed;
  if (els.androidManualStepsCard) els.androidManualStepsCard.hidden = installed;
  els.androidAppModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeAndroidAppModal() {
  if (!els.androidAppModal) return;
  els.androidAppModal.hidden = true;
  document.body.style.overflow = '';
}

async function triggerAndroidInstall() {
  if (deferredInstallPrompt) {
    try {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice?.outcome === 'accepted') {
        deferredInstallPrompt = null;
        if (els.androidInstallBanner) els.androidInstallBanner.hidden = true;
        closeAndroidAppModal();
        showToast(state.lang === 'en' ? 'KinoKH App installed on your phone!' : '🎉 កំពុងដំឡើងកម្មវិធី KinoKH ចូលទូរស័ព្ទ Android!');
      }
    } catch {
      openAndroidAppModal();
    }
    return;
  }
  openAndroidAppModal();
}

function setupAndroidAppAndPwa() {
  // Register Service Worker so Android Chrome treats KinoKH as an installable standalone app
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  const standalone = isStandaloneApp();
  document.body.classList.toggle('is-standalone-app', standalone);

  const toggleMobileSearch = () => {
    if (!els.watchView.hidden) exitWatchView();
    const open = els.searchBox.classList.toggle('mobile-open');
    if (open) {
      els.searchInput.focus();
    } else {
      els.searchDropdown.hidden = true;
    }
  };
  els.mobileSearchToggleBtn?.addEventListener('click', toggleMobileSearch);
  els.mobileBottomSearchBtn?.addEventListener('click', toggleMobileSearch);

  els.mobileBottomNav?.querySelectorAll('[data-mob-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!els.watchView.hidden) exitWatchView();
      els.searchBox.classList.remove('mobile-open');
      setActiveView(btn.dataset.mobView);
    });
  });

  if (standalone && els.mobileBottomAppLabel) {
    els.mobileBottomAppLabel.textContent = state.lang === 'en' ? 'Request' : 'ស្នើរឿង';
  }
  els.mobileBottomAppBtn?.addEventListener('click', () => {
    if (isStandaloneApp()) {
      openRequestModal();
    } else {
      openAndroidAppModal();
    }
  });

  els.openInstallAppBtn?.addEventListener('click', openAndroidAppModal);
  els.footerInstallAppBtn?.addEventListener('click', openAndroidAppModal);
  els.closeAndroidAppModal?.addEventListener('click', closeAndroidAppModal);
  els.androidAppModal?.addEventListener('click', (e) => {
    if (e.target === els.androidAppModal) closeAndroidAppModal();
  });

  els.installAndroidNowBtn?.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      await triggerAndroidInstall();
    } else {
      showToast(
        state.lang === 'en'
          ? 'Tap Chrome menu (⋮) → Install app / Add to Home screen!'
          : 'សូមចុច ⋮ នៅខាងលើស្ដាំ Chrome រួចជ្រើស «Install app»!'
      );
    }
  });

  els.androidBannerInstallBtn?.addEventListener('click', triggerAndroidInstall);
  els.androidBannerCloseBtn?.addEventListener('click', () => {
    sessionStorage.setItem('kinokh_hide_android_banner', '1');
    if (els.androidInstallBanner) els.androidInstallBanner.hidden = true;
  });

  els.copyAppLinkBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      showToast(state.lang === 'en' ? 'Link copied! Paste into Chrome on Android.' : 'បានចម្លងតំណ! សូមយកទៅបើកក្នុង Chrome លើទូរស័ព្ទ Android។');
    } catch {
      showToast(window.location.origin);
    }
  });

  // Show subtle bottom install banner on mobile web browsers until dismissed or installed
  const isMobileBrowser = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  if (isMobileBrowser && !standalone && sessionStorage.getItem('kinokh_hide_android_banner') !== '1') {
    if (els.androidInstallBanner) els.androidInstallBanner.hidden = false;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (els.androidInstallBanner && !isStandaloneApp() && sessionStorage.getItem('kinokh_hide_android_banner') !== '1') {
      els.androidInstallBanner.hidden = false;
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (els.androidInstallBanner) els.androidInstallBanner.hidden = true;
    closeAndroidAppModal();
  });
}

async function init() {
  setupNavigationAndEvents();
  setupPlayerControls();
  setupUploadModal();
  setupEpisodeModal();
  setupEditMovieModal();
  setupRequestModal();
  setupVipModal();
  setupVipAdminModal();
  setupAdminAuth();
  setupAndroidAppAndPwa();

  await loadData();
  applyLanguage();
  resetHeroAutoplay();

  if (location.pathname === '/admin' && !state.isAdmin) {
    openAdminLoginModal();
  }

  // Deep link support: clean SEO /watch/:id, legacy #watch/:id, and ?q= search
  const urlParams = new URLSearchParams(location.search);
  const queryParam = urlParams.get('q');
  if (queryParam) {
    state.searchQuery = queryParam;
    els.searchInput.value = queryParam;
    renderAll();
  }

  let deepId = '';
  if (location.pathname.startsWith('/watch/')) {
    deepId = decodeURIComponent(location.pathname.slice('/watch/'.length));
  } else if (location.hash.startsWith('#watch/')) {
    deepId = decodeURIComponent(location.hash.slice('#watch/'.length));
  }
  if (deepId) {
    const found = state.movies.find((m) => m.id === deepId);
    if (found) openWatchView(found);
  }
}

document.addEventListener('DOMContentLoaded', init);
