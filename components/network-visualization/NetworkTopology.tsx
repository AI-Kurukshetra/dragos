'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

type Node = { id: string; risk: 'critical' | 'high' | 'medium' | 'low' };
type Link = { source: string; target: string };

const riskColor: Record<string, string> = {
  critical: '#ff6b6b',
  high: '#f4b860',
  medium: '#49dcb1',
  low: '#7aa2f7'
};

export function NetworkTopology({ nodes, links }: { nodes: Node[]; links: Link[] }) {
  const ref = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    if (nodes.length === 0) {
      svg
        .append('text')
        .text('No network data available')
        .attr('x', 320)
        .attr('y', 180)
        .attr('fill', '#c7ccdd')
        .attr('text-anchor', 'middle');
      return;
    }

    const width = 640;
    const height = 360;

    const simulation = d3
      .forceSimulation(nodes as d3.SimulationNodeDatum[])
      .force(
        'link',
        d3.forceLink(links).id((d: any) => d.id).distance(120)
      )
      .force('charge', d3.forceManyBody().strength(-280))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = svg
      .append('g')
      .attr('stroke', 'rgba(255,255,255,0.2)')
      .attr('stroke-width', 1.5)
      .selectAll('line')
      .data(links)
      .join('line');

    const node = svg
      .append('g')
      .selectAll('circle')
      .data(nodes)
      .join('circle')
      .attr('r', 18)
      .attr('fill', (d: any) => riskColor[d.risk])
      .attr('stroke', '#0e0f14')
      .attr('stroke-width', 2);

    const label = svg
      .append('g')
      .selectAll('text')
      .data(nodes)
      .join('text')
      .text((d: any) => d.id)
      .attr('font-size', 11)
      .attr('fill', '#f5f7ff')
      .attr('text-anchor', 'middle')
      .attr('dy', 36);

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => (d.source as any).x)
        .attr('y1', (d: any) => (d.source as any).y)
        .attr('x2', (d: any) => (d.target as any).x)
        .attr('y2', (d: any) => (d.target as any).y);

      node
        .attr('cx', (d: any) => (d as any).x)
        .attr('cy', (d: any) => (d as any).y);

      label
        .attr('x', (d: any) => (d as any).x)
        .attr('y', (d: any) => (d as any).y);
    });

    return () => {
      simulation.stop();
    };
  }, [nodes, links]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface/80 p-4">
      <svg ref={ref} width="100%" height="360" viewBox="0 0 640 360" />
    </div>
  );
}
