-- OT Guardian Supabase schema
create extension if not exists "pgcrypto";

create type user_role as enum (
  'Admin',
  'Security Analyst',
  'Incident Responder',
  'Compliance Officer',
  'Viewer'
);

create table facilities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text,
  created_at timestamptz not null default now()
);

create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role user_role not null default 'Viewer',
  created_at timestamptz not null default now()
);

create table networks (
  id uuid primary key default gen_random_uuid(),
  facility_id uuid references facilities(id) on delete set null,
  name text not null,
  cidr_block text,
  description text,
  created_at timestamptz not null default now()
);

create table protocols (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  created_at timestamptz not null default now()
);

create table assets (
  id uuid primary key default gen_random_uuid(),
  facility_id uuid references facilities(id) on delete set null,
  network_id uuid references networks(id) on delete set null,
  protocol_id uuid references protocols(id) on delete set null,
  name text not null,
  type text not null,
  ip_address inet,
  mac_address text,
  fingerprint text,
  risk_score int not null default 0,
  created_at timestamptz not null default now()
);

create table network_traffic (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references assets(id) on delete cascade,
  protocol_id uuid references protocols(id) on delete set null,
  source_ip inet,
  destination_ip inet,
  bytes bigint not null default 0,
  packets int not null default 0,
  captured_at timestamptz not null default now()
);

create table threats (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references assets(id) on delete set null,
  severity text not null,
  description text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table vulnerabilities (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references assets(id) on delete set null,
  cve_id text,
  severity text not null,
  status text not null default 'open',
  description text not null,
  created_at timestamptz not null default now()
);

create table alerts (
  id uuid primary key default gen_random_uuid(),
  source_id uuid,
  source_type text,
  type text not null,
  severity text not null,
  status text not null default 'open',
  priority int not null default 4,
  created_at timestamptz not null default now()
);

create table incidents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  priority text not null default 'p3',
  status text not null default 'open',
  description text,
  created_at timestamptz not null default now()
);

create table policies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table compliance_reports (
  id uuid primary key default gen_random_uuid(),
  framework text not null,
  score int not null default 0,
  summary text,
  created_at timestamptz not null default now()
);

create table device_configurations (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references assets(id) on delete cascade,
  configuration jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table threat_intelligence (
  id uuid primary key default gen_random_uuid(),
  indicator text not null,
  severity text not null,
  description text,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table risk_assessments (
  id uuid primary key default gen_random_uuid(),
  facility_id uuid references facilities(id) on delete set null,
  score int not null,
  notes text,
  created_at timestamptz not null default now()
);

create table baselines (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid references assets(id) on delete cascade,
  metric text not null,
  value numeric not null,
  created_at timestamptz not null default now()
);

create table remediation_tasks (
  id uuid primary key default gen_random_uuid(),
  vulnerability_id uuid references vulnerabilities(id) on delete cascade,
  assigned_to uuid references users(id) on delete set null,
  status text not null default 'open',
  due_date date,
  created_at timestamptz not null default now()
);

create index idx_assets_facility on assets(facility_id);
create index idx_assets_network on assets(network_id);
create index idx_assets_protocol on assets(protocol_id);
create index idx_networks_facility on networks(facility_id);
create index idx_network_traffic_asset on network_traffic(asset_id);
create index idx_threats_asset on threats(asset_id);
create index idx_vulnerabilities_asset on vulnerabilities(asset_id);
create index idx_alerts_status on alerts(status);
create index idx_incidents_status on incidents(status);
create index idx_compliance_framework on compliance_reports(framework);
create index idx_audit_user on audit_logs(user_id);

create or replace function has_role(required_role user_role)
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from users u
    where u.id = auth.uid() and u.role = required_role
  );
$$;

create or replace function has_any_role(required_roles user_role[])
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from users u
    where u.id = auth.uid() and u.role = any(required_roles)
  );
$$;

create or replace function has_any_role(required_roles text[])
returns boolean
language sql
security definer
as $$
  select exists (
    select 1 from users u
    where u.id = auth.uid() and u.role = any(required_roles::user_role[])
  );
$$;

alter table facilities enable row level security;
alter table users enable row level security;
alter table networks enable row level security;
alter table protocols enable row level security;
alter table assets enable row level security;
alter table network_traffic enable row level security;
alter table threats enable row level security;
alter table vulnerabilities enable row level security;
alter table alerts enable row level security;
alter table incidents enable row level security;
alter table policies enable row level security;
alter table compliance_reports enable row level security;
alter table device_configurations enable row level security;
alter table threat_intelligence enable row level security;
alter table audit_logs enable row level security;
alter table risk_assessments enable row level security;
alter table baselines enable row level security;
alter table remediation_tasks enable row level security;

-- Basic read access for authenticated users
create policy "authenticated_read" on facilities for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on networks for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on protocols for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on assets for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on network_traffic for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on threats for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on vulnerabilities for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on alerts for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on incidents for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on policies for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on compliance_reports for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on device_configurations for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on threat_intelligence for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on audit_logs for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on risk_assessments for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on baselines for select using (auth.role() = 'authenticated');
create policy "authenticated_read" on remediation_tasks for select using (auth.role() = 'authenticated');

-- Admin write access
create policy "admin_write" on facilities for all using (has_role('Admin')) with check (has_role('Admin'));
create policy "admin_write" on networks for all using (has_role('Admin')) with check (has_role('Admin'));
create policy "admin_write" on protocols for all using (has_role('Admin')) with check (has_role('Admin'));
create policy "admin_write" on policies for all using (has_role('Admin')) with check (has_role('Admin'));

-- Analyst & responder write access
create policy "analyst_write" on assets
  for insert with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));
create policy "analyst_update" on assets
  for update using (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]))
  with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));

create policy "threat_write" on threats
  for insert with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));
create policy "threat_update" on threats
  for update using (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]))
  with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));

create policy "vuln_write" on vulnerabilities
  for insert with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));
create policy "vuln_update" on vulnerabilities
  for update using (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]))
  with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));

create policy "alert_write" on alerts
  for insert with check (has_any_role(ARRAY['Admin','Security Analyst','Incident Responder']::user_role[]));
create policy "alert_update" on alerts
  for update using (has_any_role(ARRAY['Admin','Security Analyst','Incident Responder']::user_role[]))
  with check (has_any_role(ARRAY['Admin','Security Analyst','Incident Responder']::user_role[]));

create policy "incident_write" on incidents
  for insert with check (has_any_role(ARRAY['Admin','Incident Responder']::user_role[]));
create policy "incident_update" on incidents
  for update using (has_any_role(ARRAY['Admin','Incident Responder']::user_role[]))
  with check (has_any_role(ARRAY['Admin','Incident Responder']::user_role[]));

create policy "compliance_write" on compliance_reports
  for insert with check (has_any_role(ARRAY['Admin','Compliance Officer']::user_role[]));

create policy "risk_write" on risk_assessments
  for insert with check (has_any_role(ARRAY['Admin','Security Analyst']::user_role[]));

create policy "audit_insert" on audit_logs
  for insert with check (auth.role() = 'authenticated');

create policy "user_read" on users
  for select using (auth.uid() = id or has_role('Admin'));
create policy "user_update_self" on users
  for update using (auth.uid() = id)
  with check (
    auth.uid() = id and role = (select role from users where id = auth.uid())
  );
create policy "user_update_admin" on users
  for update using (has_role('Admin'))
  with check (has_role('Admin'));
