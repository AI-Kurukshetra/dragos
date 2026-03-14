# OT Guardian API Documentation

## Authentication

- `GET /api/auth` returns the current authenticated user.

## Assets

- `GET /api/assets` list assets
- `POST /api/assets` create asset

## Networks

- `GET /api/networks` list networks
- `POST /api/networks` create network

## Threats

- `GET /api/threats` list threats
- `POST /api/threats` create threat

## Vulnerabilities

- `GET /api/vulnerabilities` list vulnerabilities
- `POST /api/vulnerabilities` create vulnerability

## Incidents

- `GET /api/incidents` list incidents
- `POST /api/incidents` create incident

## Alerts

- `GET /api/alerts` list alerts
- `POST /api/alerts` create alert

## Compliance

- `GET /api/compliance` list compliance reports
- `POST /api/compliance` generate report

## Analytics

- `GET /api/analytics` analytics snapshot

## Monitoring

- `GET /api/monitoring` recent traffic
- `POST /api/monitoring` ingest traffic

## Intelligence

- `GET /api/intelligence` threat intelligence

## Assessments

- `GET /api/assessments` risk assessments

## Configurations

- `GET /api/configurations` device configurations

## Reports

- `GET /api/reports` compliance reports

## Integrations

- `GET /api/integrations` integration catalog
- `POST /api/integrations/webhook` webhook intake

## Metrics

- `GET /api/metrics` in-memory metrics snapshot
