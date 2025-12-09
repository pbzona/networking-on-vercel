#!/bin/bash

# Remove a subdomain from cdn.local testing
# Usage: ./proxy/remove-subdomain.sh <subdomain>
# Example: ./proxy/remove-subdomain.sh test

set -e

PROFILE_NAME="cdn-only-subdomains"

if [ -z "$1" ]; then
    echo "Usage: $0 <subdomain>"
    echo "Example: $0 test"
    echo ""
    echo "This removes <subdomain>.cdn.local from /etc/hosts"
    exit 1
fi

SUBDOMAIN="$1"
HOSTNAME="${SUBDOMAIN}.cdn.local"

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

# Get existing hosts, filter out the one to remove
EXISTING=$(hostctl list "$PROFILE_NAME" 2>/dev/null | grep "127.0.0.1" | awk '{print $2}' | grep -v "^$HOSTNAME$" || true)

# Remove old profile
sudo hostctl remove "$PROFILE_NAME" 2>/dev/null || true

# Recreate with remaining hosts if any
if [ -n "$EXISTING" ]; then
    sudo hostctl add "$PROFILE_NAME" <<EOF
$(for h in $EXISTING; do echo "127.0.0.1 $h"; done)
EOF
    echo "Removed: $HOSTNAME"
    echo ""
    echo "Remaining subdomains:"
    hostctl list | grep "cdn.local" | grep -v "^#" || true
else
    echo "Removed: $HOSTNAME"
    echo ""
    echo "No subdomains remaining"
fi
