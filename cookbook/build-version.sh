#!/bin/sh
set -eu
sha=${COMMIT_REF:-$(git rev-parse HEAD)}
case "$sha" in ''|*[!0-9a-f]*) echo "Invalid commit hash" >&2; exit 1;; esac
short=$(printf '%s' "$sha" | cut -c1-7)
for file in dist/cookbook/index.html dist/cookbook/cookies.html; do
  sed -i "s/__BUILD_COMMIT__/$sha/g;s/__BUILD_SHORT__/$short/g" "$file"
done
rm -f dist/cookbook/build-version.sh
