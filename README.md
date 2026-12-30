# Local Dashboard Starter

A local-only TypeScript starter using Vue 3, Vite, Fastify, npm workspaces, AG Grid Community, and Apache ECharts.

## Requirements

- Node.js 20.19+ or 22.12+ (recommended: current Node.js LTS)
- npm

## Install

From this directory:

```bash
npm install
```

## Development

```bash
npm run dev
```

This builds the shared `common` package, then starts:

- Vue/Vite at http://localhost:5173
- Fastify API at http://localhost:3000

Open the Vite URL in your browser. Vite proxies `/api` requests to Fastify. Both servers bind to `127.0.0.1`, so they are only reachable from this laptop.

You can also run the processes separately in two terminals:

```bash
npm run dev:server
npm run dev:client
```

If you change files in `common/src`, rebuild the common package with:

```bash
npm run build -w @myapp/common
```

## Production-style local run

```bash
npm run build
npm start
```

Vite builds the client into `client/dist`. Fastify then serves those static files and the API together at http://localhost:3000. No Vite development server is needed for this mode.

## Where to put your code

- `server/`: Fastify startup, API routes, and server-side orchestration.
- `common/`: shared TypeScript interfaces and constants. Export them from `common/src/index.ts`.
- `client/`: Vue components, browser-side services, styles, and Vite configuration.

The sample API data is in `server/src/routes/dashboard.ts`. Replace it with calls to your existing file-reading and processing code. Keep that existing business logic independent of Fastify so it can be reused.

The shared sample interfaces are in `common/src/models.ts`. JSON dates are represented as ISO strings because `Date` objects are serialized to strings over HTTP.

## Security / local-only binding

Both development servers and the production Fastify server bind to `127.0.0.1`, not `0.0.0.0`. This restricts network access to the local machine. Avoid changing the host binding unless you intentionally want other devices to connect.
