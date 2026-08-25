#!/usr/bin/env bash
# Build the site: compile the site generator, bundle CSS+JS, render pages,
# then build the pagefind search index.
#
# Process spawning happens here, in a plain shell script, rather than from
# inside the compiled March binary — see the NOTE ON PROCESS SPAWNING in
# lib/by_chase.march for why.
set -euo pipefail
cd "$(dirname "$0")/.."

# The March compiler installed via opam (`march` on PATH) cannot currently
# resolve the Dom stdlib module for --target js (a real gap in that build,
# not a project bug — a plain `Dom.find(...)` fails to compile standalone
# too). A locally-built checkout of the march compiler's own repo does not
# have this gap. Override MARCH_JS_BIN once that's fixed upstream / once
# `march` on PATH is rebuilt from a checkout that has the fix.
MARCH_JS_BIN="${MARCH_JS_BIN:-/Users/80197052/code/march/_build/default/bin/main.exe}"

rm -rf out .march/js-build
npm run build:css

mkdir -p .march/js-build
"$MARCH_JS_BIN" --target js -o .march/js-build/site.mjs src/js/site.march
cp src/js/site_ffi.mjs .march/js-build/site_ffi.mjs
npx esbuild .march/js-build/site.mjs --bundle --format=esm --minify --outfile=static/js/site.mjs

forge build
./.march/build/debug/by_chase
npx pagefind --site out

echo "build complete: out/"
