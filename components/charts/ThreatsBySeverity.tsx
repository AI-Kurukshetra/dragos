'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export function ThreatsBySeverity({
  data
}: {
  data: { severity: string; count: number }[];
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="severity" stroke="#c7ccdd" />
          <YAxis stroke="#c7ccdd" />
          <Tooltip
            cursor={{ fill: 'rgba(73,220,177,0.1)' }}
            contentStyle={{
              background: '#151827',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12
            }}
          />
          <Bar dataKey="count" fill="#49dcb1" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
