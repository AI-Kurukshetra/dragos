# OT Guardian – Industrial Cybersecurity Intelligence Platform

OT Guardian is a full-stack platform for monitoring OT networks, detecting threats, assessing vulnerabilities, and providing compliance-ready security analytics.

## Stack

- Next.js App Router + React + TypeScript + TailwindCSS
- Supabase (PostgreSQL + Auth + Realtime)
- D3.js for network topology visualization
- Recharts for analytics charts
- TanStack Query for client state

## Project Structure

```
app/
  (auth)/
  (dashboard)/
  api/
components/
  ui/
  charts/
  network-visualization/
  tables/
  forms/
lib/
  api/
  supabase/
  utils/
  security/
services/
  asset-discovery/
  threat-detection/
  vulnerability-scanner/
  compliance-engine/
  incident-engine/
  alert-engine/
types/
database/
  schema.sql
  migrations/
```

## Setup

1. Install dependencies

```bash
npm install
```

2. Configure environment variables in `.env.local`

```
SUPABASE_URL=your-project-url
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. Apply database schema in Supabase

Run the SQL in `database/schema.sql` inside the Supabase SQL editor.

4. Run the app

```bash
npm run dev
```

5. Run tests

```bash
npm test
npm run test:playwright
```

## Features

- Network Asset Discovery
- Protocol Analysis (Modbus, DNP3, EtherNet/IP, OPC-UA)
- Real-time Threat Detection
- Vulnerability Assessment
- Network Topology Visualization
- Incident Response Workflows
- Compliance Reporting (NERC CIP, IEC 62443, NIST CSF)
- Alert Management
- Historical Security Analytics
- RBAC with Supabase Auth + RLS
- Audit Logging
- Risk Scoring Engine

## Security

- Supabase Auth with JWT
- Row Level Security policies in `database/schema.sql`
- Role-based access control enforced via `users` table

## Notes

- The API routes in `app/api` use Zod validation and return typed responses.
- The network topology visualization uses D3 force simulation.
- The incident lifecycle is implemented in `services/incident-engine`.
- Additional documentation lives in `docs/api.md`, `docs/deployment.md`, and `docs/architecture.md`.
