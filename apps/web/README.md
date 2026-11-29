# SooqJordan Web

Next.js frontend for the SooqJordan marketplace.

## Workspace

This app is part of the root pnpm workspace and uses `@sooqjordan/shared` and
`@sooqjordan/config`. Install dependencies from the repository root before
building the app.

```sh
pnpm install
pnpm --filter @sooqjordan/shared build
pnpm --filter @sooqjordan/web build
```

Cloudflare Workers Builds uses this directory as its root and runs the app's
build and deploy commands from here.
