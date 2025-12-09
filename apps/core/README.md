# @cdn-only/core

Main Next.js application. Handles subdomain routes via `/s/[subdomain]/`.

## Development

```bash
pnpm dev  # runs on port 4000
```

## Routes

| Route | Description |
|-------|-------------|
| `/s/[subdomain]/` | Subdomain homepage |
| `/s/[subdomain]/[...slug]` | Subdomain pages |

## Access

- Direct: https://core.local
- Via shield: https://test.cdn.local → `/s/test`
