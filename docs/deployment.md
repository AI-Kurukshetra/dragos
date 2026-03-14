# Deployment Guide

## Environment Variables

Set the following environment variables in your deployment platform:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Build & Run (Docker)

```bash
docker build -t ot-guardian .
docker run -p 3000:3000 --env-file .env.local ot-guardian
```

## HTTPS

Use a reverse proxy (NGINX, Cloudflare, or managed TLS) to terminate TLS. Ensure the proxy forwards `x-forwarded-for` headers to preserve rate limiting.

## Supabase

- Apply `database/schema.sql` in Supabase SQL editor.
- Enable Row Level Security policies from the schema.

## Scaling

- Deploy multiple Next.js instances behind a load balancer.
- Use Supabase connection pooling for high traffic environments.
