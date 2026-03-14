export type UserRole =
  | 'Admin'
  | 'Security Analyst'
  | 'Incident Responder'
  | 'Compliance Officer'
  | 'Viewer';

export type Asset = {
  id: string;
  name: string;
  type: string;
  facility_id: string | null;
  network_id: string | null;
  protocol_id: string | null;
  ip_address: string | null;
  mac_address: string | null;
  risk_score: number;
  fingerprint: string | null;
  created_at: string;
};

export type Threat = {
  id: string;
  asset_id: string | null;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  status: 'open' | 'investigating' | 'contained' | 'resolved';
  created_at: string;
};

export type Vulnerability = {
  id: string;
  asset_id: string | null;
  cve_id: string | null;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'mitigated' | 'accepted';
  description: string;
  created_at: string;
};

export type Incident = {
  id: string;
  title: string;
  status: 'open' | 'in_response' | 'resolved';
  priority: 'p1' | 'p2' | 'p3' | 'p4';
  created_at: string;
};

export type Alert = {
  id: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'acknowledged' | 'closed';
  created_at: string;
};
