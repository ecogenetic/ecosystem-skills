#!/usr/bin/env bash
# tools/validate-skills.sh
# Structural validator for ecosystem-skills repo
set -euo pipefail

ERRORS=0

echo "Validating ecosystem-skills..."

# 1. Every skill dir has SKILL.md
for dir in skills/*/; do
  [ -f "$dir/SKILL.md" ] || { echo "FAIL: $dir missing SKILL.md"; ERRORS=$((ERRORS+1)); }
done

# 2. Every SKILL.md has valid frontmatter
for f in skills/*/SKILL.md; do
  [ -f "$f" ] || continue
  head -1 "$f" | grep -q '^---$' || { echo "FAIL: $f missing frontmatter"; ERRORS=$((ERRORS+1)); }
  grep -q '^name:' "$f" || { echo "FAIL: $f missing name"; ERRORS=$((ERRORS+1)); }
  grep -q '^description:' "$f" || { echo "FAIL: $f missing description"; ERRORS=$((ERRORS+1)); }
  grep -q '^argument-hint:' "$f" || { echo "FAIL: $f missing argument-hint"; ERRORS=$((ERRORS+1)); }
done

# 3. Every skill has thumbnails
for dir in skills/*/; do
  [ -d "$dir" ] || continue
  [ -f "$dir/thumbnails/light.webp" ] || { echo "FAIL: $dir missing thumbnails/light.webp"; ERRORS=$((ERRORS+1)); }
  [ -f "$dir/thumbnails/dark.webp" ] || { echo "FAIL: $dir missing thumbnails/dark.webp"; ERRORS=$((ERRORS+1)); }
done

# 4. No placeholders
if grep -r "TODO\|TBD\|PLACEHOLDER\|FIXME" skills/ 2>/dev/null; then
  echo "FAIL: placeholders found in skills/"
  ERRORS=$((ERRORS+1))
fi

# 5. Cross-references valid (basic check)
for f in skills/*/SKILL.md; do
  [ -f "$f" ] || continue
  # Extract "see <skill-name>" patterns (skill names have hyphens)
  refs=$(grep -oE 'see [a-z]+-[a-z-]+' "$f" | cut -d' ' -f2 || true)
  for ref in $refs; do
    if [ ! -d "skills/$ref" ]; then
      echo "FAIL: $f references non-existent skill '$ref'"
      ERRORS=$((ERRORS+1))
    fi
  done
done

# 6. Meta-data files exist
[ -f "meta-data/mcp-tool-map.json" ] || { echo "FAIL: missing meta-data/mcp-tool-map.json"; ERRORS=$((ERRORS+1)); }
[ -f "meta-data/rest-api-map.json" ] || { echo "FAIL: missing meta-data/rest-api-map.json"; ERRORS=$((ERRORS+1)); }

if [ $ERRORS -eq 0 ]; then
  echo "PASS: all checks passed"
  exit 0
else
  echo "FAIL: $ERRORS errors"
  exit 1
fi