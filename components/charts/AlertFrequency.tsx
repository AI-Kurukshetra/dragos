'use client';

import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

export function AlertFrequency({
  data
}: {
  data: { label: string; count: number }[];
}) {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="label" stroke="#c7ccdd" />
          <YAxis stroke="#c7ccdd" />
          <Tooltip
            cursor={{ stroke: '#49dcb1' }}
            contentStyle={{
              background: '#151827',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12
            }}
          />
          <Line type="monotone" dataKey="count" stroke="#f4b860" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
