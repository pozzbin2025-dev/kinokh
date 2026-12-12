FROM node:20-alpine

WORKDIR /app
COPY package.json server.js ./
COPY public ./public
COPY data ./data
RUN mkdir -p /app/videos

ENV PORT=3000
ENV HOST=0.0.0.0
EXPOSE 3000

CMD ["node", "server.js"]
