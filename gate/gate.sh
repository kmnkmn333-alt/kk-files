#!/bin/bash
# pre-publish gate: 390px elementFromPoint sweep on every interactive element
# usage: gate.sh <url> [url...]   exit 1 if any page fails
cd /home/sandbox || exit 2
fail=0; total=0
for u in "$@"; do
  total=$((total+1))
  out=$(WAIT=${WAIT:-8000} W=390 H=844 timeout 45 node evalpage.js "$u" /home/sandbox/runbook/gate/probe.js 2>/dev/null | tr -d '\n')
  cn=$(echo "$out" | python3 -c "import json,sys
try: d=json.load(sys.stdin)
except Exception: print(-1); raise SystemExit
print(d.get('cn',0))" 2>/dev/null)
  dn=$(echo "$out" | python3 -c "import json,sys
try: d=json.load(sys.stdin)
except Exception: print(-1); raise SystemExit
print(d.get('dn',0))" 2>/dev/null)
  if [ "$cn" = "0" ] && [ "$dn" = "0" ]; then echo "PASS $u  covered=0 dead=0"
  else fail=$((fail+1)); echo "FAIL $u  covered=$cn dead=$dn  $out"; fi
  echo "$u|$cn|$dn" >> /home/sandbox/runbook/gate/last-run.txt
done
echo "TOTAL $total FAIL $fail"
[ "$fail" = "0" ] || exit 1
