#!/bin/bash

# Setup local hostnames for cdn-only development
# Requires hostctl: brew install guumaster/tap/hostctl

set -e

PROFILE_NAME="cdn-only"

echo "Setting up local hostnames for cdn-only development..."
echo ""

# Check if hostctl is installed
if ! command -v hostctl &> /dev/null; then
    echo "Error: hostctl is not installed."
    echo "Install it with: brew install guumaster/tap/hostctl"
    exit 1
fi

# Remove existing profile if it exists
if hostctl list | grep -q "$PROFILE_NAME"; then
    echo "Removing existing $PROFILE_NAME profile..."
    sudo hostctl remove "$PROFILE_NAME" 2>/dev/null || true
fi

# Add new hosts
echo "Adding hostnames..."
sudo hostctl add "$PROFILE_NAME" <<EOF
127.0.0.1 core.local
127.0.0.1 shield.local
127.0.0.1 cdn.local
EOF

echo ""
echo "Hostnames configured successfully!"
echo ""
echo "  core.local   -> 127.0.0.1"
echo "  shield.local -> 127.0.0.1"
echo "  cdn.local    -> 127.0.0.1"
echo ""
echo "To enable/disable:"
echo "  sudo hostctl enable cdn-only"
echo "  sudo hostctl disable cdn-only"
echo ""
echo "To remove:"
echo "  sudo hostctl remove cdn-only"
echo ""
echo "Next steps:"
echo "  1. Run ./proxy/setup-certs.sh to generate TLS certificates"
echo "  2. Run: caddy run --config proxy/Caddyfile"
echo "  3. Run: pnpm dev"
echo ""
echo "Then access:"
echo "  https://core.local        - Debug dashboard"
echo "  https://shield.local      - Shield API"
echo "  https://*.cdn.local       - Custom domain testing"
