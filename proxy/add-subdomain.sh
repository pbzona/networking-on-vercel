#!/bin/bash

# Add a new subdomain for cdn.local testing
# Usage: ./proxy/add-subdomain.sh <subdomain>
# Example: ./proxy/add-subdomain.sh test

set -e

PROFILE_NAME="cdn-only-subdomains"

if [ -z "$1" ]; then
    echo "Usage: $0 <subdomain>"
    echo "Example: $0 test"
    echo ""
    echo "This adds <subdomain>.cdn.local to /etc/hosts"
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

# Check if subdomain already exists
if hostctl list | grep -q "$HOSTNAME"; then
    echo "Subdomain $HOSTNAME already exists"
    exit 0
fi

# Add to existing profile or create new one
if hostctl list | grep -q "$PROFILE_NAME"; then
    # Profile exists, add to it
    echo "Adding $HOSTNAME to $PROFILE_NAME profile..."
    sudo hostctl add "$PROFILE_NAME" --from <(echo "127.0.0.1 $HOSTNAME") 2>/dev/null || {
        # If add fails, recreate profile with all hosts
        EXISTING=$(hostctl list "$PROFILE_NAME" 2>/dev/null | grep -v "^#" | grep "127.0.0.1" | awk '{print $2}' | tr '\n' ' ')
        sudo hostctl remove "$PROFILE_NAME" 2>/dev/null || true
        sudo hostctl add "$PROFILE_NAME" <<EOF
$(for h in $EXISTING; do echo "127.0.0.1 $h"; done)
127.0.0.1 $HOSTNAME
EOF
    }
else
    # Create new profile
    echo "Creating $PROFILE_NAME profile with $HOSTNAME..."
    sudo hostctl add "$PROFILE_NAME" <<EOF
127.0.0.1 $HOSTNAME
EOF
fi

echo ""
echo "Added: https://$HOSTNAME"
echo ""
echo "Current subdomains:"
hostctl list | grep "cdn.local" | grep -v "^#" || true
