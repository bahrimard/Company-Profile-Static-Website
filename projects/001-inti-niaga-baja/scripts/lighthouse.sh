#!/bin/sh
# Dijalankan DI DALAM container inb-lighthouse (lihat scripts/lighthouse.ps1). Mobile, throttling bawaan Lighthouse.
# Container berbagi jaringan dengan Apache uji, jadi situs diakses sebagai http://localhost (dianggap secure context oleh Chrome).
set -e
cd /out
for p in "" "produk/" "produk/besi-hollow-kotak/" "kontak/" "daftar-penawaran/" "kalkulator-berat/"; do
  name="lh-$(echo "${p:-home}" | tr '/' '_')"
  lighthouse "http://localhost/$p" \
    --chrome-flags="--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage" \
    --only-categories=performance,accessibility,best-practices,seo \
    --output=json --output-path="/out/$name.json" --quiet
done
