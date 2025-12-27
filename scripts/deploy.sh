#!/bin/bash

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}AVGRD Components - Deploy Script${NC}"
echo "=================================="
echo ""

# Check for uncommitted changes
if [[ -n $(git status --porcelain) ]]; then
    echo -e "${RED}Error: You have uncommitted changes.${NC}"
    echo "Please commit or stash your changes before deploying."
    exit 1
fi

# Get current version
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo -e "Current version: ${YELLOW}${CURRENT_VERSION}${NC}"
echo ""

# Prompt for version bump type
echo "Select version bump type:"
echo "  1) patch  (bug fixes)           - $(npx semver $CURRENT_VERSION -i patch)"
echo "  2) minor  (new features)        - $(npx semver $CURRENT_VERSION -i minor)"
echo "  3) major  (breaking changes)    - $(npx semver $CURRENT_VERSION -i major)"
echo ""
read -p "Enter choice [1-3]: " choice

case $choice in
    1) BUMP_TYPE="patch" ;;
    2) BUMP_TYPE="minor" ;;
    3) BUMP_TYPE="major" ;;
    *)
        echo -e "${RED}Invalid choice. Exiting.${NC}"
        exit 1
        ;;
esac

# Calculate new version
NEW_VERSION=$(npx semver $CURRENT_VERSION -i $BUMP_TYPE)

echo ""
echo -e "Bumping version: ${YELLOW}${CURRENT_VERSION}${NC} → ${GREEN}${NEW_VERSION}${NC}"
echo ""
read -p "Continue? [y/N]: " confirm

if [[ ! $confirm =~ ^[Yy]$ ]]; then
    echo "Aborted."
    exit 0
fi

# Bump version in package.json (without creating git tag yet)
npm version $BUMP_TYPE --no-git-tag-version

# Commit the version bump
git add package.json package-lock.json 2>/dev/null || git add package.json
git commit -m "chore: bump version to ${NEW_VERSION}"

# Create git tag
git tag -a "v${NEW_VERSION}" -m "Release v${NEW_VERSION}"

echo ""
echo -e "${GREEN}Version bumped and tagged locally.${NC}"
echo ""
echo "Ready to push. This will trigger the npm publish workflow."
read -p "Push to origin? [y/N]: " push_confirm

if [[ ! $push_confirm =~ ^[Yy]$ ]]; then
    echo ""
    echo -e "${YELLOW}Not pushed. To push manually:${NC}"
    echo "  git push origin $(git branch --show-current)"
    echo "  git push origin v${NEW_VERSION}"
    exit 0
fi

# Push commit and tag
git push origin $(git branch --show-current)
git push origin "v${NEW_VERSION}"

echo ""
echo -e "${GREEN}Done! Version v${NEW_VERSION} pushed.${NC}"
echo "GitHub Actions will now publish to npm."
