import { formatRiskScore } from './format';

export function buildTopology(
  assets: { id: string; name: string; risk_score: number; ip_address?: string | null }[],
  traffic: { asset_id: string | null; destination_ip?: string | null }[]
) {
  const ipToAsset = new Map<string, string>();
  assets.forEach((asset) => {
    if (asset.ip_address) ipToAsset.set(asset.ip_address, asset.id);
  });

  const nodes = assets.map((asset) => ({
    id: asset.name,
    risk: formatRiskScore(asset.risk_score).toLowerCase() as
      | 'critical'
      | 'high'
      | 'medium'
      | 'low'
  }));

  const idToName = new Map(assets.map((asset) => [asset.id, asset.name] as const));

  const links = traffic
    .map((record) => {
      if (!record.asset_id || !record.destination_ip) return null;
      const targetAssetId = ipToAsset.get(record.destination_ip);
      if (!targetAssetId) return null;
      const sourceName = idToName.get(record.asset_id);
      const targetName = idToName.get(targetAssetId);
      if (!sourceName || !targetName || sourceName === targetName) return null;
      return { source: sourceName, target: targetName };
    })
    .filter((link): link is { source: string; target: string } => Boolean(link));

  return { nodes, links };
}

type SegmentationInsight = {
  segment: string;
  assets: string[];
  crossSegmentFlows: number;
  recommendation: string;
};

function getSubnet(ip?: string | null) {
  if (!ip) return null;
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  return `${parts[0]}.${parts[1]}.${parts[2]}.0/24`;
}

export function buildSegmentationInsights(
  assets: { id: string; name: string; risk_score: number; ip_address?: string | null }[],
  traffic: { asset_id: string | null; destination_ip?: string | null }[]
): SegmentationInsight[] {
  const assetSubnet = new Map<string, string>();
  const segmentAssets = new Map<string, string[]>();

  assets.forEach((asset) => {
    const subnet = getSubnet(asset.ip_address);
    if (!subnet) return;
    assetSubnet.set(asset.id, subnet);
    const list = segmentAssets.get(subnet) ?? [];
    list.push(asset.name);
    segmentAssets.set(subnet, list);
  });

  const crossSegmentCounts = new Map<string, number>();
  traffic.forEach((record) => {
    if (!record.asset_id || !record.destination_ip) return;
    const sourceSubnet = assetSubnet.get(record.asset_id);
    const destinationSubnet = getSubnet(record.destination_ip);
    if (!sourceSubnet || !destinationSubnet) return;
    if (sourceSubnet === destinationSubnet) return;
    crossSegmentCounts.set(sourceSubnet, (crossSegmentCounts.get(sourceSubnet) ?? 0) + 1);
  });

  return Array.from(segmentAssets.entries()).map(([segment, assetNames]) => {
    const crossSegmentFlows = crossSegmentCounts.get(segment) ?? 0;
    const recommendation =
      crossSegmentFlows > 5
        ? 'High cross-segment chatter detected. Consider tighter ACLs and VLAN isolation.'
        : crossSegmentFlows > 0
          ? 'Moderate cross-segment activity. Validate required routes and monitor.'
          : 'Segment appears isolated. Maintain current segmentation controls.';
    return {
      segment,
      assets: assetNames,
      crossSegmentFlows,
      recommendation
    };
  });
}
