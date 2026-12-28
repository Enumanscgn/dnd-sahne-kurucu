#!/bin/sh
# derle, adrese surum ekle (onbellek), gonder
V=$(date +%s); npx esbuild src/app.js --bundle --minify --format=esm --outfile=docs/app.js --loader:.json=json --log-level=error && sed -i "s/app\.js[^\"]*\"/app.js?v=$V\"/" docs/index.html && sed -i "s/index\.html[^\"]*\"/index.html?v=$V\"/" docs/manifest.json && git add -A && git commit -qm "${1:-Güncelleme}" && git push -q origin main && echo $V
