#!/bin/zsh

set -e

cd "/Users/zishuo/Documents/核心项目/personal-website"

if lsof -nP -iTCP:4173 -sTCP:LISTEN >/dev/null 2>&1; then
  open "http://localhost:4173/"
  exit 0
fi

python3 -m http.server 4173 >/tmp/personal-website.log 2>&1 &
sleep 1
open "http://localhost:4173/"
