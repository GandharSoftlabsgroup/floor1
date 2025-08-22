// services/map/FloorPlanParser.ts
// Converts raw CAD/BIM/image files → standard graph

import { Graph, Node, Edge } from '../routing/Graph';

export const parseFloorPlan = (filePath: string): Graph => {
  console.log('Parsing floor plan from:', filePath); // temporary usage
  // TODO: implement DWG/IFC parsing
  const nodes: Node[] = [
    { id: 'A', x: 0, y: 0, floor: 1 },
    { id: 'B', x: 10, y: 0, floor: 1 },
  ];
  const edges: Edge[] = [{ from: 'A', to: 'B', weight: 10 }];
  return { nodes, edges };
};
