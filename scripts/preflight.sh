#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
python3 -B scripts/site_guard.py
python3 -B scripts/test_guard.py
node --check source-links.js
node scripts/test-sources.cjs
node --check browser-memory.js
node --check birthday.js
node --check atlas.js
node --check cards/data.js
node --check cards/cards.js
node tests/card-lounges.cjs
node tests/lounges-coverage.cjs
node --check awards/awards.js
node tests/accrual.cjs
node tests/award-tickets.cjs
node scripts/test-review.cjs
node scripts/test-review-items.cjs
node scripts/review.cjs check
