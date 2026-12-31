#!/bin/bash
# pdfcheck.sh — بوابة عرض الملفات: كل PDF لازم يتعرض فعلاً (canvas/img) ومفيش رسالة خطأ
# usage: pdfcheck.sh <baseViewUrl> <pdfUrl> [pdfUrl...]   exit 1 = فشل
BASE=${1:?base}; shift
cd /home/sandbox || exit 2
ok=0; fail=0
for p in "$@"; do
  u="$BASE$(case "$BASE" in *\?*) echo '&';; *) echo '?';; esac)f=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1],safe=''))" "$p")"
  out=$(WAIT=11000 W=390 H=844 timeout 40 node evalpage.js "$u" /home/sandbox/pub-nav/gate/pdfprobe.js 2>/dev/null | tr -d '\n')
  good=$(printf '%s' "$out" | python3 -c "
import json,sys
try: d=json.load(sys.stdin)
except Exception: print('ERR'); raise SystemExit
print('OK' if ((d.get('canvas',0)>0 or d.get('imgOk',0)>0) and not d.get('msg')) else 'NO')
" 2>/dev/null)
  if [ "$good" = "OK" ]; then ok=$((ok+1)); else fail=$((fail+1)); echo "FAIL $p  $out"; fi
done
echo "TOTAL $((ok+fail)) OK $ok FAIL $fail"
[ "$fail" = "0" ] || exit 1
