-- OT Guardian seed data

-- Facilities
insert into facilities (id, name, location)
values
  ('11111111-1111-1111-1111-111111111111', 'Plant Orion', 'Austin, TX'),
  ('22222222-2222-2222-2222-222222222222', 'Plant Horizon', 'Raleigh, NC')
on conflict (id) do nothing;

-- Protocols
insert into protocols (id, name, category)
values
  ('33333333-3333-3333-3333-333333333333', 'Modbus', 'Fieldbus'),
  ('44444444-4444-4444-4444-444444444444', 'DNP3', 'SCADA'),
  ('55555555-5555-5555-5555-555555555555', 'OPC-UA', 'Industrial IoT'),
  ('66666666-6666-6666-6666-666666666666', 'PROFINET', 'Industrial Ethernet')
on conflict (id) do nothing;

-- Networks
insert into networks (id, facility_id, name, cidr_block, description)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Orion Core', '10.40.0.0/24', 'Primary OT segment'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'Horizon Control', '10.50.0.0/24', 'Control zone segment')
on conflict (id) do nothing;

-- Assets
insert into assets (id, facility_id, network_id, protocol_id, name, type, ip_address, mac_address, fingerprint, risk_score)
values
  ('aaaa1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '33333333-3333-3333-3333-333333333333', 'PLC-Alpha-01', 'PLC', '10.40.0.11', '00:1A:2B:3C:4D:11', 'seed-plc-alpha', 78),
  ('aaaa2222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '44444444-4444-4444-4444-444444444444', 'RTU-Delta-02', 'RTU', '10.40.0.21', '00:1A:2B:3C:4D:22', 'seed-rtu-delta', 63),
  ('aaaa3333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '55555555-5555-5555-5555-555555555555', 'SCADA-Core', 'SCADA', '10.40.0.31', '00:1A:2B:3C:4D:33', 'seed-scada-core', 55),
  ('bbbb1111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '66666666-6666-6666-6666-666666666666', 'HMI-Line-4', 'HMI', '10.50.0.14', '00:1A:2B:3C:4D:44', 'seed-hmi-line', 71),
  ('bbbb2222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '33333333-3333-3333-3333-333333333333', 'PLC-Bravo-07', 'PLC', '10.50.0.19', '00:1A:2B:3C:4D:55', 'seed-plc-bravo', 82)
on conflict (id) do nothing;

-- Network traffic
insert into network_traffic (id, asset_id, protocol_id, source_ip, destination_ip, bytes, packets, captured_at)
values
  (gen_random_uuid(), 'aaaa1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', '10.40.0.11', '10.40.0.31', 582340, 1480, now() - interval '10 minutes'),
  (gen_random_uuid(), 'aaaa2222-2222-2222-2222-222222222222', '44444444-4444-4444-4444-444444444444', '10.40.0.21', '10.40.0.11', 42310, 310, now() - interval '8 minutes'),
  (gen_random_uuid(), 'aaaa3333-3333-3333-3333-333333333333', '55555555-5555-5555-5555-555555555555', '10.40.0.31', '10.50.0.14', 223910, 740, now() - interval '6 minutes'),
  (gen_random_uuid(), 'bbbb1111-1111-1111-1111-111111111111', '66666666-6666-6666-6666-666666666666', '10.50.0.14', '10.50.0.19', 93210, 415, now() - interval '5 minutes'),
  (gen_random_uuid(), 'bbbb2222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', '10.50.0.19', '10.40.0.21', 128990, 620, now() - interval '3 minutes');

-- Threats
insert into threats (id, asset_id, severity, description, status, created_at)
values
  (gen_random_uuid(), 'aaaa1111-1111-1111-1111-111111111111', 'critical', 'Unauthorized DNP3 command detected', 'open', now() - interval '2 hours'),
  (gen_random_uuid(), 'bbbb2222-2222-2222-2222-222222222222', 'high', 'Modbus write burst anomaly', 'open', now() - interval '1 hour')
;

-- Vulnerabilities
insert into vulnerabilities (id, asset_id, cve_id, severity, status, description, created_at)
values
  (gen_random_uuid(), 'aaaa1111-1111-1111-1111-111111111111', 'CVE-2024-12345', 'high', 'open', 'Legacy PLC firmware vulnerability', now() - interval '4 days'),
  (gen_random_uuid(), 'bbbb1111-1111-1111-1111-111111111111', 'CVE-2023-7788', 'medium', 'open', 'HMI web server misconfiguration', now() - interval '7 days')
;

-- Alerts
insert into alerts (id, source_id, source_type, type, severity, status, priority, created_at)
values
  (gen_random_uuid(), 'aaaa1111-1111-1111-1111-111111111111', 'asset', 'Unauthorized Command', 'Critical', 'open', 1, now() - interval '20 minutes'),
  (gen_random_uuid(), 'bbbb2222-2222-2222-2222-222222222222', 'asset', 'Modbus Burst', 'High', 'open', 2, now() - interval '15 minutes');

-- Incidents
insert into incidents (id, title, priority, status, description, created_at)
values
  (gen_random_uuid(), 'Unauthorized DNP3 Command', 'p1', 'in_response', 'Incident response initiated for unauthorized control command', now() - interval '90 minutes'),
  (gen_random_uuid(), 'HMI Credential Abuse', 'p2', 'open', 'Credential abuse attempt on HMI Line 4', now() - interval '3 hours');

-- Policies
insert into policies (id, name, description)
values
  (gen_random_uuid(), 'Segmentation Standard', 'Zone-based segmentation policy for OT assets'),
  (gen_random_uuid(), 'Remote Access Policy', 'MFA required for vendor remote access')
;

-- Compliance reports
insert into compliance_reports (id, framework, score, summary, created_at)
values
  (gen_random_uuid(), 'NERC CIP', 86, 'Compliant with minor gaps in asset inventory.', now() - interval '2 days'),
  (gen_random_uuid(), 'IEC 62443', 79, 'Controls in place with remediation tasks pending.', now() - interval '5 days');

-- Device configurations
insert into device_configurations (id, asset_id, configuration, created_at)
values
  (gen_random_uuid(), 'aaaa1111-1111-1111-1111-111111111111', '{"firmware":"v3.2.1","ports":[502,20000],"last_patch":"2024-11-02"}', now() - interval '6 days'),
  (gen_random_uuid(), 'bbbb1111-1111-1111-1111-111111111111', '{"firmware":"v2.9.4","ports":[443,4840],"last_patch":"2024-10-18"}', now() - interval '9 days');

-- Threat intelligence
insert into threat_intelligence (id, indicator, severity, description, created_at)
values
  (gen_random_uuid(), 'IOC: 10.50.0.99', 'high', 'Suspicious scanning host detected in OT subnet.', now() - interval '1 day'),
  (gen_random_uuid(), 'HASH: 9f2c1a...', 'medium', 'Known malware hash targeting PLCs.', now() - interval '2 days');

-- Audit logs (user_id left null for demo)
insert into audit_logs (id, user_id, action, entity, entity_id, metadata, created_at)
values
  (gen_random_uuid(), null, 'asset_discovered', 'assets', 'aaaa1111-1111-1111-1111-111111111111', '{"source":"sensor-alpha"}', now() - interval '1 day'),
  (gen_random_uuid(), null, 'policy_updated', 'policies', null, '{"by":"system"}', now() - interval '2 days');

-- Risk assessments
insert into risk_assessments (id, facility_id, score, notes, created_at)
values
  (gen_random_uuid(), '11111111-1111-1111-1111-111111111111', 72, 'Legacy PLC firmware elevates risk.', now() - interval '3 days'),
  (gen_random_uuid(), '22222222-2222-2222-2222-222222222222', 64, 'Segmentation improvements lowered exposure.', now() - interval '4 days');

-- Baselines
insert into baselines (id, asset_id, metric, value, created_at)
values
  (gen_random_uuid(), 'aaaa1111-1111-1111-1111-111111111111', 'avg_packets', 1200, now() - interval '1 day'),
  (gen_random_uuid(), 'bbbb1111-1111-1111-1111-111111111111', 'avg_packets', 800, now() - interval '1 day');

-- Remediation tasks (assigned_to null for demo)
insert into remediation_tasks (id, vulnerability_id, assigned_to, status, due_date, created_at)
values
  (gen_random_uuid(), (select id from vulnerabilities limit 1), null, 'open', current_date + 14, now() - interval '1 day');
