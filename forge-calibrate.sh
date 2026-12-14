#!/usr/bin/env bash
set -euo pipefail
dir=${1:?Supply the working directory containing base and parts}
test -f "$dir/base/B01_09.png"
for height in 1 0.83 1.20; do
  node -e "require('fs').writeFileSync('forge-shapes.json',JSON.stringify(Object.fromEntries(require('./sheets.json').map(s=>[s.id,{paint:true,height:$height}]))))"
  node frame-audit.js "$dir/fit$height"
done
python forge-select.py "$dir/base" "$dir/fit1" "$dir/fit0.83" "$dir/fit1.20"
node frame-audit.js "$dir/fixed"
python frame-audit.py "$dir/fixed" docs/forge-audit.csv
for yaw in -0.18 0.7 -1.28 1.25; do
  node -e "require('fs').writeFileSync('forge-angles.json',JSON.stringify(Object.fromEntries(require('./sheets.json').map(s=>[s.id,$yaw]))))"
  node frame-audit.js "$dir/yaw$yaw" B03 B04 B05 B06 B09 B12 B13 B14
done
python forge-views.py "$dir/fixed" "$dir/yaw-0.18" "$dir/yaw0.7" "$dir/yaw-1.28" "$dir/yaw1.25"
node frame-audit.js "$dir/final"
python frame-audit.py "$dir/final" docs/forge-view-audit.csv
python forge-review.py "$dir/final" "$dir/Moonfall-Frame-Review.html"
