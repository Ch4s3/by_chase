#!/usr/bin/env bash
# Build the site: compile the site generator, bundle CSS, render pages,
# then build the pagefind search index.
#
# Process spawning happens here, in a plain shell script, rather than from
# inside the compiled March binary — see the NOTE ON PROCESS SPAWNING in
# lib/by_chase.march for why.
set -euo pipefail
cd "$(dirname "$0")/.."

rm -rf out
npm run build:css
forge build
./.march/build/debug/by_chase
npx pagefind --site out

echo "build complete: out/"
