#!/bin/bash
# Host side (macOS): screenshots the Wine "Setup - ..." window with screencapture -l (only that window, never the whole display)
# and keeps each image that differs from the one before. Usage: cap.sh <outDir>   (run it while Drv.exe is driving the wizard)
# Compile the helper once: swiftc wins.swift -o wins
out="${1:-raw}"; mkdir -p "$out"; rm -f "$out"/*; last=""; n=0
for i in $(seq 1 400); do
  id=$(./wins | grep -E "wine Setup - " | awk '{print $1}' | head -1)
  if [ -n "$id" ]; then
    screencapture -x -o -l "$id" "$out/tmp.png" 2>/dev/null
    h=$(md5 -q "$out/tmp.png")
    if [ "$h" != "$last" ]; then n=$((n+1)); cp "$out/tmp.png" "$out/p$(printf %02d $n).png"; last=$h; fi
  fi
  sleep 0.5
done
