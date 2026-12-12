#!/usr/bin/env bash
set -euo pipefail

output="${1:-_site}"
if [[ -e "$output" ]]; then
  echo "Output already exists: $output" >&2
  exit 1
fi

mkdir -p "$output/css" "$output/js"
cp index.html CNAME "$output/"
cp css/portfolio.css "$output/css/"
cp js/portfolio.js "$output/js/"
cp -R files .well-known "$output/"
