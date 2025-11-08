import type { BlueprintGraph } from "@/types/graph";

export function getUpstreamNodeIds(
  graph: BlueprintGraph,
  nodeId: string
): string[] {
  const incoming = new Map<string, string[]>();
  for (const edge of graph.edges) {
    if (!incoming.has(edge.target)) {
      incoming.set(edge.target, []);
    }
    incoming.get(edge.target)!.push(edge.source);
  }

  const visited = new Set<string>();
  const stack = [nodeId];

  while (stack.length) {
    const current = stack.pop()!;
    const preds = incoming.get(current) || [];
    for (const pred of preds) {
      if (!visited.has(pred)) {
        visited.add(pred);
        stack.push(pred);
      }
    }
  }

  return Array.from(visited);
}

export function getUpstreamNodes(graph: BlueprintGraph, nodeId: string) {
  const ids = new Set(getUpstreamNodeIds(graph, nodeId));
  return graph.nodes.filter((n) => ids.has(n.id));
}
