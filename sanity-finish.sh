#!/usr/bin/env bash
set -euo pipefail
die(){ echo; echo "STOPPED: $1" >&2; exit 1; }
STUDIO="$(dirname "$PWD")/studio-scape-data"

echo "[1/4] Removing the package"
npm uninstall @sanity/client

echo "[2/4] Building"
npm run build || die "build failed. Nothing pushed or deleted."

echo "[3/4] Push"
git status --short -- src prerender.js package.json package-lock.json
read -r -p "These will go live. Type PUSH to continue: " a
[ "$a" = "PUSH" ] || die "not pushed, Sanity documents kept"
git add -A src prerender.js package.json package-lock.json
git commit -m "Remove Sanity; apply SEO fixes" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01XN6uUQHVFXPPi4ux8H2irm"
git push

echo "[4/4] Deleting Sanity articles"
IDS=$( cd "$STUDIO" && npx --no-install sanity documents query '*[_type=="article"]._id' --api-version 2024-01-01 \
  | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).join(" ")))' )
[ -n "$IDS" ] || { echo "No article documents left."; exit 0; }
echo "$IDS" | tr ' ' '\n'
read -r -p "Type DELETE to permanently remove these: " a
[ "$a" = "DELETE" ] || die "documents kept"
( cd "$STUDIO" && npx --no-install sanity documents delete $IDS )
echo "DONE"
