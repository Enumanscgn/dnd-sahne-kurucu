#!/bin/sh
# derle, adrese surum ekle (onbellek), gonder. "./yayinla.sh --derle" yalniz derler.
set -e
V=$(date +%s); D="--bundle --minify --format=esm --define:SURUM=\"$V\" --log-level=error"
node --test test/*.mjs > /dev/null || { echo "test kaldi: node --test test/*.mjs"; exit 1; }
npx esbuild src/app.js src/can.js $D --outdir=docs --loader:.json=json
npx esbuild src/zar/panel.js src/zar/arka.js src/zar/sahne.js src/zar/pdf.js src/zar/pencere.js $D --outdir=docs/zar
npx esbuild src/dm/arka.js src/dm/ekran.js $D --outdir=docs/dm --loader:.json=json
cp node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs docs/zar/pdf-isci.js
sed -i -E "s/\.(js|html|css)(\?v=[0-9]*)?\"/.\1?v=$V\"/g" docs/index.html docs/can.html docs/manifest.json docs/zar/panel.html docs/zar/sahne.html docs/zar/arka.html docs/zar/pencere.html docs/zar/manifest.json docs/dm/arka.html docs/dm/ekran.html
[ "$1" = "--derle" ] && exit 0
git add -A; git commit -qm "${1:-Güncelleme}"; git push -q origin main; echo $V
