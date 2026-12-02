# SmartRail Backend

## Stack
- Node.js 26.14.0 LTS
- Express.js 5.3.0
- PostgreSQL 19.0
- REST API

## Responsibility
The backend owns API routes, business logic, server-side validation, administrator authentication and all database access.

**The backend is the only application allowed to connect to PostgreSQL.**

## Run locally
Open a separate terminal in the `backend` folder:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

The local `.env` file contains development configuration. Replace placeholder database values when database setup is completed in Phase 3. Never commit the real `.env` file.

## Health check
With the backend running, open:
http://localhost:4000/api/v1/health

Expected response:
```json
{
  "success": true,
  "data": {
    "service": "SmartRail API",
    "status": "healthy"
  }
}
```

This is only the initial API skeleton. Database operations and project endpoints will be developed in Phase 4.
