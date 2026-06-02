#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${ROOT}/submission-pack"
GAME="swamp-hop"
TEAM="swamp-hop"

rm -rf "${OUT}"
mkdir -p "${OUT}/components/games/${GAME}"
mkdir -p "${OUT}/public/submissions/${GAME}"
mkdir -p "${OUT}/submissions/${TEAM}/${GAME}"

echo "Copying game components..."
cp -R "${ROOT}/components/swamp-hop/." "${OUT}/components/games/${GAME}/"

echo "Copying assets..."
cp -R "${ROOT}/public/swamp-hop/." "${OUT}/public/submissions/${GAME}/"
rm -f "${OUT}/public/submissions/${GAME}/ANIMATIONS.md"
rm -f "${OUT}/public/submissions/${GAME}/background.png"
rm -f "${OUT}/public/submissions/${GAME}/scene.png"
rm -f "${OUT}/public/submissions/${GAME}/advance-button.png"

echo "Copying metadata..."
cp "${ROOT}/metadata.json" "${OUT}/submissions/${TEAM}/${GAME}/metadata.json"
if [ -f "${ROOT}/submissions/${TEAM}/${GAME}/README.md" ]; then
  cp "${ROOT}/submissions/${TEAM}/${GAME}/README.md" "${OUT}/submissions/${TEAM}/${GAME}/README.md"
fi

echo "Rewriting asset paths for submissions preview..."
find "${OUT}/components/games/${GAME}" -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.css" \) -print0 \
  | while IFS= read -r -d '' file; do
      sed -i '' 's|/swamp-hop/|/submissions/swamp-hop/|g' "$file"
      sed -i '' 's|from "../shared/|from "@/components/shared/|g' "$file"
    done

echo "Done. Submission pack ready at: ${OUT}"
echo "Next: update metadata.json payout address + telegram, then open PR from this folder."
