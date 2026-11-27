#!/bin/sh
# Tests fuer KRIEGSKUNST 1944 (benoetigt Node.js 22 oder neuer)
set -e
cd "$(dirname "$0")"
awk '/^<script>$/{n++; next} n==2 && /^<\/script>$/{exit} n==2{print}' CANVAS.md > game.js
cat strict_head.js game.js career_tail.js > run_career.js
node run_career.js
