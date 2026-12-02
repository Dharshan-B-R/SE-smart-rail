# SmartRail Frontend

## Selected stack
- React 19.3.1
- TypeScript
- Vite 8.4.0
- Tailwind CSS 4.3.5 using `@tailwindcss/vite`

## Responsibility
The frontend contains passenger and administrator user interfaces. It communicates with the backend using the REST API.

**The frontend must never connect directly to PostgreSQL or contain database credentials.**

## Local setup
Use Node.js 26.14.0 LTS.

After initializing the Vite React + TypeScript application in this folder:

```powershell
npm install
npm install tailwindcss @tailwindcss/vite
npm run dev
```

Generate and commit the package lockfile after successful installation. Configure the API address in a local `.env` file based on `.env.example`.

Only public frontend configuration belongs in variables prefixed with `VITE_`; never put secrets there.

## Development address
http://localhost:5173

Frontend implementation begins in Phase 5.
