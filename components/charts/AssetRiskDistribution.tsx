'use client';

import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export function AssetRiskDistribution({
  data
}: {
  data: { label: string; value: number }[];
}) {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius={45}
            outerRadius={70}
            fill="#49dcb1"
            stroke="rgba(255,255,255,0.1)"
          />
          <Tooltip
            contentStyle={{
              background: '#151827',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
