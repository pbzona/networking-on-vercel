#!/bin/bash

# Remove a .here domain and its certificate
# Usage: ./proxy/remove-domain.sh <domain>
# Example: ./proxy/remove-domain.sh myapp

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CERTS_DIR="$SCRIPT_DIR/certs"
CADDYFILE="$SCRIPT_DIR/Caddyfile"
PROFILE_NAME="cdn-only-domains"

if [ -z "$1" ]; then
    echo "Usage: $0 <domain>"
    echo "Example: $0 myapp"
    echo ""
    echo "This removes <domain>.here and its certificate."
    exit 1
fi

DOMAIN="$1"
HOSTNAME="${DOMAIN}.here"

# Check if hostctl is installed
if ! command -v hostctl &> /dev/null; then
    echo "Error: hostctl is not installed."
    echo "Install it with: brew install guumaster/tap/hostctl"
    exit 1
fi

# Remove certificate
if [ -f "$CERTS_DIR/${HOSTNAME}.pem" ]; then
    echo "Removing certificate for $HOSTNAME..."
    rm -f "$CERTS_DIR/${HOSTNAME}.pem" "$CERTS_DIR/${HOSTNAME}-key.pem"
else
    echo "No certificate found for $HOSTNAME"
fi

# Remove from Caddyfile
if grep -q "^${HOSTNAME} {" "$CADDYFILE"; then
    echo "Removing $HOSTNAME from Caddyfile..."
    # Remove the block: starts with "$HOSTNAME {" and ends with "}"
    # Use awk to skip the block
    awk -v host="$HOSTNAME" '
        $0 ~ "^" host " \\{" { skip = 1; next }
        skip && /^}$/ { skip = 0; next }
        skip { next }
        # Also skip empty lines right before a domain block we removed
        { print }
    ' "$CADDYFILE" > "$CADDYFILE.tmp"
    
    # Clean up multiple consecutive empty lines
    cat -s "$CADDYFILE.tmp" > "$CADDYFILE"
    rm -f "$CADDYFILE.tmp"
else
    echo "Domain $HOSTNAME not found in Caddyfile"
fi

# Remove from hosts
if hostctl list | grep -q "$PROFILE_NAME"; then
    # Get existing hosts, filter out the one to remove
    EXISTING=$(hostctl list "$PROFILE_NAME" 2>/dev/null | grep "127.0.0.1" | awk '{print $2}' | grep -v "^$HOSTNAME$" || true)

    # Remove old profile
    sudo hostctl remove "$PROFILE_NAME" 2>/dev/null || true

    # Recreate with remaining hosts if any
    if [ -n "$EXISTING" ]; then
        sudo hostctl add "$PROFILE_NAME" <<EOF
$(for h in $EXISTING; do echo "127.0.0.1 $h"; done)
EOF
    fi
fi

echo ""
echo "Removed: $HOSTNAME"
echo ""
echo "Restart Caddy to apply: pnpm proxy"
