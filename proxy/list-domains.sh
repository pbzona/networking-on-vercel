#!/bin/bash
# List all configured subdomains and custom domains

echo "=== Subdomains (*.cdn.local) ==="
hostctl list | grep cdn.local | awk '{print $3}' | sed 's/\.cdn\.local$//' | sort || echo "  (none)"

echo ""
echo "=== Custom Domains (*.here) ==="
hostctl list | grep '\.here' | grep -v cdn.local | awk '{print $3}' | sed 's/\.here$//' | sort || echo "  (none)"
