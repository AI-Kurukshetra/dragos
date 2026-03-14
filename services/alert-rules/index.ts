export type AlertRule = {
  id: string;
  name: string;
  condition: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'active' | 'disabled';
};

export function listAlertRules(): AlertRule[] {
  return [
    {
      id: 'rule-unauthorized-dnp3',
      name: 'Unauthorized DNP3 Command',
      condition: 'protocol = DNP3 AND action = write AND user not in allowlist',
      severity: 'High',
      status: 'active'
    },
    {
      id: 'rule-modbus-burst',
      name: 'Modbus Burst Writes',
      condition: 'protocol = Modbus AND writes > 20 per minute',
      severity: 'Medium',
      status: 'active'
    },
    {
      id: 'rule-unusual-port',
      name: 'Unusual OT Port Access',
      condition: 'destination_port not in baseline_ports',
      severity: 'Low',
      status: 'disabled'
    }
  ];
}
