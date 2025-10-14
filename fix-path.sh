#!/bin/bash

# Fix PATH environment variable for WSL2
# This script removes Windows paths that shouldn't be accessible from WSL2

echo "🔧 Fixing PATH environment variable..."

# Get current PATH
CURRENT_PATH="$PATH"

# Remove Windows paths (anything starting with /mnt/c/)
CLEAN_PATH=$(echo "$CURRENT_PATH" | tr ':' '\n' | grep -v '^/mnt/c/' | tr '\n' ':' | sed 's/:$//')

# Add essential Linux paths if they're missing
ESSENTIAL_PATHS="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games"

# Check if essential paths are in the clean path
for path in $(echo "$ESSENTIAL_PATHS" | tr ':' ' '); do
    if ! echo "$CLEAN_PATH" | grep -q "$path"; then
        CLEAN_PATH="$CLEAN_PATH:$path"
    fi
done

echo "📋 Current PATH (first 200 chars):"
echo "$CURRENT_PATH" | cut -c1-200
echo "..."

echo ""
echo "✅ Cleaned PATH (first 200 chars):"
echo "$CLEAN_PATH" | cut -c1-200
echo "..."

# Export the clean PATH
export PATH="$CLEAN_PATH"

echo ""
echo "🎉 PATH has been cleaned! PowerShell paths removed."
echo "💡 To make this permanent, run: source ~/.zshrc"