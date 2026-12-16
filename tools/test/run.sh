#!/bin/bash
# Headless test run: tools/test/run.sh <scenario>   (supers | specials | matches | atlas=id1,id2,...)
# Starts the test server if needed, loads the game with scen.js and prints out/result.json. Images land in out/.
cd "$(dirname "$0")"; rm -f out/result.json
ss -ltn | grep -q ":8799 " || { nohup python3 "$PWD/server.py" &>/dev/null & sleep 1; }
PROF=$(mktemp -d)
perl -e 'alarm 560; exec @ARGV' google-chrome --headless=new --disable-gpu --no-sandbox --user-data-dir=$PROF --virtual-time-budget=900000 --window-size=800,450 "http://127.0.0.1:8799/__t.html#$1" &>/dev/null &
for i in $(seq 1 185); do [ -f out/result.json ] && break; sleep 3; done; pkill -f "user-data-dir=$PROF"; rm -rf $PROF; cat out/result.json
