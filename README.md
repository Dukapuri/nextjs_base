# Next On-premise Base

Reusable Next.js base project for on-premise admin/service applications.

## Stack

- Next.js App Router
- NextAuth
- Axios client API layer
- TanStack React Query
- React Hook Form + Zod
- Zustand
- Multipart upload helpers
- Standalone build for on-premise deployment

## Start

```bash
yarn install
yarn dev
```

Copy `.env.example` to `.env.local` and replace secrets before production use.

## Guides

- API usage: [docs/API_GUIDE.md](docs/API_GUIDE.md)
- Common systems: [docs/COMMON_SYSTEMS.md](docs/COMMON_SYSTEMS.md)
- Project structure: [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)

## Common UI Catalog

Run `yarn dev` and open `http://localhost:3000`.

The main page is an Ant Design catalog with reusable tabs for common UI, forms, modal/confirm, table/search, API methods, upload/download, and project structure.
