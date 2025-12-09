#!/bin/bash

# Remove all .here domains and their certificates
# Usage: ./proxy/clear-domains.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CERTS_DIR="$SCRIPT_DIR/certs"
CADDYFILE="$SCRIPT_DIR/Caddyfile"
PROFILE_NAME="cdn-only-domains"

# Check if hostctl is installed
if ! command -v hostctl &> /dev/null; then
    echo "Error: hostctl is not installed."
    echo "Install it with: brew install guumaster/tap/hostctl"
    exit 1
fi

# Find all .here domains in Caddyfile
DOMAINS=$(grep -E "^[a-zA-Z0-9_-]+\.here \{" "$CADDYFILE" | sed 's/ {//' || true)

if [ -z "$DOMAINS" ]; then
    echo "No .here domains configured"
    exit 0
fi

echo "Removing domains and certificates:"
for hostname in $DOMAINS; do
    echo "  - $hostname"
    
    # Remove certificate if it exists
    if [ -f "$CERTS_DIR/${hostname}.pem" ]; then
        rm -f "$CERTS_DIR/${hostname}.pem" "$CERTS_DIR/${hostname}-key.pem"
    fi
done

# Remove all .here blocks from Caddyfile
echo "Updating Caddyfile..."
awk '
    /^[a-zA-Z0-9_-]+\.here \{/ { skip = 1; next }
    skip && /^}$/ { skip = 0; next }
    skip { next }
    { print }
' "$CADDYFILE" > "$CADDYFILE.tmp"

# Clean up multiple consecutive empty lines
cat -s "$CADDYFILE.tmp" > "$CADDYFILE"
rm -f "$CADDYFILE.tmp"

# Remove the hosts profile
if hostctl list | grep -q "$PROFILE_NAME"; then
    sudo hostctl remove "$PROFILE_NAME"
fi

echo ""
echo "All .here domains cleared"
echo ""
echo "Restart Caddy to apply: pnpm proxy"
