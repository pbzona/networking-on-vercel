# cdn-only

Test environment for CDN proxy patterns and multi-tenant routing. The **shield** app acts as a CDN cache layer, rewriting subdomain and custom domain requests to the **core** app's `/s/[domain]/` routes.

Use this to test:
- ISR behavior across deployments
- CDN cache invalidation patterns
- Multi-tenant subdomain routing
- Custom domain handling

## Architecture

```
*.cdn.local / *.here
        │
        ▼
┌──────────────────┐
│  Caddy (443)     │
│  TLS + logging   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐      ┌──────────────────┐
│  shield (3000)   │ ───► │  core (4000)     │
│  CDN cache layer │      │  /s/[domain]/    │
│  rewrites hosts  │      │  /s/[domain]/[slug]
└──────────────────┘      └──────────────────┘
```

**Routing examples:**
| Request | Core Route |
|---------|------------|
| `test.cdn.local/` | `/s/test` |
| `test.cdn.local/hello` | `/s/test/hello` |
| `myapp.here/` | `/s/myapp.here` |
| `myapp.here/about` | `/s/myapp.here/about` |

## Setup

```bash
mise install          # Install tools (node, pnpm, caddy, hostctl)
pnpm install          # Install dependencies
pnpm setup-hosts      # Configure /etc/hosts
pnpm dev              # Start all services
```

Access:
- https://core.local — Core app directly
- https://shield.local — Shield app directly
- https://test.cdn.local — Via shield (after `pnpm add-subdomain test`)

## Domain Management

**Subdomains** (`*.cdn.local`) — use wildcard cert:
```bash
pnpm add-subdomain test
pnpm remove-subdomain test
pnpm clear-subdomains
```

**Custom domains** (`*.here`) — generates individual certs:
```bash
pnpm add-domain myapp
pnpm remove-domain myapp
pnpm clear-domains
```

**List all:**
```bash
pnpm list-domains
```

## Core App Routes

| Route | Description |
|-------|-------------|
| `/s/[domain]` | Domain landing page |
| `/s/[domain]/[slug]` | Page within domain |
| `/debug/headers` | Request headers |
| `/debug/proxy` | Proxy flow debugging |
| `/debug/request` | Full request details |

Pages display colored badges for **deployment ID** and **generation time** to verify ISR regeneration and cache behavior.

## Proxy Logs

Request logs: `proxy/logs/access.log` (JSON format)

## Environment Variables

| Variable | Default |
|----------|---------|
| `CORE_HOST` | `http://localhost:4000` |
| `SHIELD_HOST` | `http://localhost:3000` |
| `VERCEL_DEPLOYMENT_ID` | `local` |
