#!/bin/bash

# Remove all cdn.local subdomains added by this tool
# Usage: ./proxy/clear-subdomains.sh

set -e

PROFILE_NAME="cdn-only-subdomains"

# Check if hostctl is installed
if ! command -v hostctl &> /dev/null; then
    echo "Error: hostctl is not installed."
    echo "Install it with: brew install guumaster/tap/hostctl"
    exit 1
fi

# Check if profile exists
if ! hostctl list | grep -q "$PROFILE_NAME"; then
    echo "No subdomains configured"
    exit 0
fi

# Show what will be removed
echo "Removing subdomains:"
hostctl list "$PROFILE_NAME" 2>/dev/null | grep "127.0.0.1" | awk '{print "  - " $2}' || true

# Remove the profile
sudo hostctl remove "$PROFILE_NAME"

echo ""
echo "All subdomains cleared"
