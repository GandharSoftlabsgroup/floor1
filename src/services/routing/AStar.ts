// services/routing/AStar.ts
// A* algorithm with Euclidean distance heuristic

import { Graph, Node } from './Graph';

const heuristic = (a: Node, b: Node) =>
  Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);

export const aStar = (
  graph: Graph,
  startId: string,
  endId: string,
): string[] => {
  const open = new Set<string>([startId]);
  const cameFrom: Record<string, string | null> = {};
  const gScore: Record<string, number> = {};
  const fScore: Record<string, number> = {};

  graph.nodes.forEach(n => {
    gScore[n.id] = Infinity;
    fScore[n.id] = Infinity;
  });
  gScore[startId] = 0;
  fScore[startId] = heuristic(
    graph.nodes.find(n => n.id === startId)!,
    graph.nodes.find(n => n.id === endId)!,
  );

  while (open.size > 0) {
    const current = [...open].reduce((a, b) => (fScore[a] < fScore[b] ? a : b));
    if (current === endId) {
      const path: string[] = [];
      let node: string | null | undefined = endId;
      while (node) {
        path.unshift(node);
        node = cameFrom[node] || undefined;
      }
      return path;
    }

    open.delete(current);
    const neighbors = graph.edges
      .filter(e => e.from === current || e.to === current)
      .map(e => (e.from === current ? e.to : e.from));

    neighbors.forEach(neighbor => {
      const tentative =
        gScore[current] +
        graph.edges.find(
          e =>
            (e.from === current && e.to === neighbor) ||
            (e.to === current && e.from === neighbor),
        )!.weight;

      if (tentative < gScore[neighbor]) {
        cameFrom[neighbor] = current;
        gScore[neighbor] = tentative;
        fScore[neighbor] =
          tentative +
          heuristic(
            graph.nodes.find(n => n.id === neighbor)!,
            graph.nodes.find(n => n.id === endId)!,
          );
        open.add(neighbor);
      }
    });
  }

  return [];
};
