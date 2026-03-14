# Architecture Overview

OT Guardian follows the architecture described in `ARCHITECTURE.md`:

- Edge sensors collect OT traffic metadata.
- Stream processing normalizes protocol events.
- Detection engines classify threats and vulnerabilities.
- Supabase stores OT assets, alerts, incidents, and compliance data.
- Next.js dashboard renders security operations workflows.

## Components

- **Frontend**: Next.js App Router, TailwindCSS, D3/Recharts visualizations.
- **Backend**: Next.js API routes + server actions.
- **Database**: Supabase Postgres with RLS.
- **Realtime**: Supabase Realtime channels.

## Services

- Asset Discovery
- Threat Detection
- Vulnerability Scanner
- Compliance Engine
- Incident Engine
- Alert Engine
- Analytics Service
