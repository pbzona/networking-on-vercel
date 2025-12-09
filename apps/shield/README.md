# @cdn-only/shield

CDN cache layer that rewrites subdomain requests to core.

## Development

```bash
pnpm dev  # runs on port 3000
```

## How It Works

Shield receives requests on `*.cdn.local` and rewrites them to core's `/s/[subdomain]/` routes:

| Request | Rewritten To |
|---------|--------------|
| `test.cdn.local/` | `core:4000/s/test` |
| `test.cdn.local/page` | `core:4000/s/test/page` |

## CDN Caching

All rewrites include cache headers:
```
CDN-Cache-Control: s-maxage=120, stale-while-revalidate=31556952
```

## Access

- Direct: https://shield.local
- Subdomains: https://test.cdn.local, https://hey.cdn.local
