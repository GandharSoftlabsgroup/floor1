// services/routing/Dijkstra.ts
// Basic Dijkstra algorithm for shortest path

import { Graph } from './Graph';

export const dijkstra = (
  graph: Graph,
  startId: string,
  endId: string,
): string[] => {
  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const visited = new Set<string>();

  graph.nodes.forEach(n => (distances[n.id] = Infinity));
  distances[startId] = 0;

  while (visited.size < graph.nodes.length) {
    const current = Object.keys(distances).reduce((a, b) =>
      !visited.has(b) && distances[a] < distances[b] ? a : b,
    );

    if (!current || distances[current] === Infinity) break;
    visited.add(current);

    graph.edges
      .filter(e => e.from === current || e.to === current)
      .forEach(edge => {
        const neighbor = edge.from === current ? edge.to : edge.from;
        if (visited.has(neighbor)) return;

        const newDist = distances[current] + edge.weight;
        if (newDist < distances[neighbor]) {
          distances[neighbor] = newDist;
          previous[neighbor] = current;
        }
      });
  }

  // Reconstruct path
  const path: string[] = [];
  let node: string | undefined = endId;
  while (node) {
    path.unshift(node);
    node = previous[node] || undefined;
  }

  return path;
};
