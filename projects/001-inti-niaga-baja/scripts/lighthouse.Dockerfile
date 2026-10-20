# Image alat ukur: Chromium + Lighthouse. Dibuat SEKALI (unduhan Chromium besar), dipakai ulang oleh scripts/lighthouse.ps1.
# Bukan bagian dari situs dan tidak dipakai di produksi.
FROM node:24-bookworm-slim
RUN apt-get update -qq \
 && apt-get install -y -qq --no-install-recommends chromium \
 && rm -rf /var/lib/apt/lists/* \
 && npm install -g lighthouse@13.5.0 --no-audit --no-fund
ENV CHROME_PATH=/usr/bin/chromium
