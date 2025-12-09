#!/bin/bash

# Add a new .here domain pointing to localhost:3000
# Usage: ./proxy/add-domain.sh <domain>
# Example: ./proxy/add-domain.sh myapp

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CADDYFILE="$SCRIPT_DIR/Caddyfile"
PROFILE_NAME="cdn-only-domains"

if [ -z "$1" ]; then
    echo "Usage: $0 <domain>"
    echo "Example: $0 myapp"
    echo ""
    echo "This adds <domain>.here pointing to localhost:3000"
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

# Check if domain already exists in Caddyfile
if grep -q "^${HOSTNAME} {" "$CADDYFILE"; then
    echo "Domain $HOSTNAME already exists in Caddyfile"
    exit 0
fi

# Add to hosts
if hostctl list | grep -q "$HOSTNAME"; then
    echo "Host $HOSTNAME already exists in /etc/hosts"
else
    if hostctl list | grep -q "$PROFILE_NAME"; then
        # Profile exists, get existing hosts and recreate with new one
        EXISTING=$(hostctl list "$PROFILE_NAME" 2>/dev/null | grep "127.0.0.1" | awk '{print $2}' || true)
        sudo hostctl remove "$PROFILE_NAME" 2>/dev/null || true
        sudo hostctl add "$PROFILE_NAME" <<EOF
$(for h in $EXISTING; do echo "127.0.0.1 $h"; done)
127.0.0.1 $HOSTNAME
EOF
    else
        # Create new profile
        echo "Creating $PROFILE_NAME profile..."
        sudo hostctl add "$PROFILE_NAME" <<EOF
127.0.0.1 $HOSTNAME
EOF
    fi
fi

# Add to Caddyfile
echo "Adding $HOSTNAME to Caddyfile..."
cat >> "$CADDYFILE" <<EOF

$HOSTNAME {
	import logging
	reverse_proxy localhost:3000
}
EOF

echo ""
echo "Added: https://$HOSTNAME → localhost:3000"
echo ""
echo "Restart Caddy to apply: pnpm proxy"
