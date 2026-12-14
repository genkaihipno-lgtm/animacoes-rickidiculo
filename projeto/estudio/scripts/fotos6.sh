#!/bin/bash
# fotos do Ivou 6 nos segundos pedidos: bash scripts/fotos6.sh nome "4.9,6,8" colunas escala
export CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe" COMP=Ivou6 PROPS="{\"ts\":[$2]}"; n=$(echo "$2" | tr ',' '\n' | wc -l)
node scripts/bridge-stills.mjs out/ivou6/$1_ $(seq -s, 0 $((n-1))) ${4:-0.4} 2>&1 | grep -v "^still" | sort | uniq -c | head -8
python scripts/folha-fotos.py out/ivou6/$1.jpg ${3:-6} out/ivou6/$1_ $n "$2"
