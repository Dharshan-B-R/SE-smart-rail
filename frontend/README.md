# SmartRail Frontend

## Stack
- React 19.3.1
- TypeScript 7.0.2
- Vite 8.4.0
- Tailwind CSS 4.3.5 with `@tailwindcss/vite`

## Responsibility
The frontend contains passenger and administrator interfaces. It communicates with the backend using the REST API.

**The frontend must never connect directly to PostgreSQL or contain database credentials.**

## Run locally
Open a terminal in the `frontend` folder:

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

The Vite development server proxies `/api` requests to http://localhost:4000. A local `.env` file can override the API base URL using `VITE_API_BASE_URL`.

## Build checks
```powershell
npm run typecheck
npm run build
```

The starter screen is only a project foundation. Passenger and administrator features will be developed in Phase 5.
