#!/bin/sh
# Runs at image build time (see Dockerfile).
# Appends ?v=<content-hash> to every local asset reference in index.html, and to the
# font urls inside assets/fonts/fonts.css, so any change to a file changes its URL
# and browsers fetch the new version automatically. No manual version bumps.
set -eu
ROOT="${1:-/usr/share/nginx/html}"
cd "$ROOT"

hash_of() { sha256sum "$1" | cut -c1-10; }
is_local_asset() {
  case "$1" in
    http:*|https:*|//*|data:*|mailto:*|tel:*|\#*|"") return 1 ;;
  esac
  [ -f "$1" ]
}

# 1) fonts referenced from fonts.css (relative to assets/fonts/)
for css in assets/fonts/fonts.css; do
  [ -f "$css" ] || continue
  dir=$(dirname "$css")
  for ref in $(grep -oE 'url\([^)]+\)' "$css" | sed -E 's/^url\(//; s/\)$//; s/^["'"'"']//; s/["'"'"']$//' | sort -u); do
    case "$ref" in data:*|http*) continue ;; esac
    [ -f "$dir/$ref" ] || continue
    h=$(hash_of "$dir/$ref")
    sed -i "s|url($ref)|url($ref?v=$h)|g" "$css"
  done
done

# 2) local assets referenced from HTML (src / href / srcset)
for ref in $(grep -oE '(src|href|srcset)="[^"]+"' index.html | sed -E 's/^[a-z]+="//; s/"$//' | sort -u); do
  is_local_asset "$ref" || continue
  h=$(hash_of "$ref")
  sed -i -E "s|(src\|href\|srcset)=\"$ref\"|\1=\"$ref?v=$h\"|g" index.html
done
