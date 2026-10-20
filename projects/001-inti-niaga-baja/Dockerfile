# Image untuk DEVELOPMENT LOKAL saja (build + tes + dev server).
# Production = shared hosting: cukup upload isi folder dist/ (tanpa Docker, tanpa Node).
FROM node:24-bookworm-slim

ENV NODE_ENV=development \
    NPM_CONFIG_UPDATE_NOTIFIER=false \
    NPM_CONFIG_FUND=false

WORKDIR /app

# Lapisan dependensi di-cache terpisah dari kode
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Jalankan sebagai user non-root bawaan image
RUN chown -R node:node /app
USER node

EXPOSE 8080
CMD ["npm", "run", "dev"]
