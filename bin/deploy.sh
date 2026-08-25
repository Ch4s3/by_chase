#!/usr/bin/env bash
# Deploy the site to Cloudflare Pages: full build, then `wrangler pages deploy`.
#
# Prerequisites (one-time, done by you — not run by this script):
#   1. `npx wrangler login`                              — authenticate the CLI
#   2. Create the Pages project (dashboard, or:
#        `npx wrangler pages project create <name>`)
#   3. In that project's dashboard settings, add by-cha.se as a custom domain
#      (its nameservers are already on Cloudflare, so this is just adding the
#      domain in Pages, not a DNS migration).
#
# Usage:
#   CF_PAGES_PROJECT=by-cha-se bin/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."

: "${CF_PAGES_PROJECT:?set CF_PAGES_PROJECT to your Cloudflare Pages project name}"

./bin/build.sh
npx wrangler pages deploy out --project-name "$CF_PAGES_PROJECT"
