# Eterna Solution

Responsive IT recruitment and staffing website for the US market.

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

Page content lives in `src/content/` and is validated with Zod schemas in `src/lib/`. Content changes require a rebuild and redeployment. The homepage design reference and asset inventory are in `design-reference/`.

Before launch, provide the real domain, approved company/contact details and business claims, legal text reviewed by qualified counsel, and any required form/email or analytics credentials. No external credentials are stored in client code.
