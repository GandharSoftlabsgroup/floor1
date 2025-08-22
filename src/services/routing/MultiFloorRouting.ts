// services/routing/MultiFloorRouting.ts
// Adds floor transition penalties for lifts, escalators, stairs

import { Graph, Edge } from './Graph';

export const addFloorTransitions = (graph: Graph): Graph => {
  const extraEdges: Edge[] = [];

  graph.nodes.forEach(node => {
    if (
      node.type === 'lift' ||
      node.type === 'stairs' ||
      node.type === 'escalator'
    ) {
      graph.nodes
        .filter(n => n.type === node.type && n.id !== node.id)
        .forEach(target => {
          extraEdges.push({
            from: node.id,
            to: target.id,
            weight: 10, // penalty for floor change
          });
        });
    }
  });

  return { ...graph, edges: [...graph.edges, ...extraEdges] };
};
