// services/routing/Graph.ts
// Data structures for indoor navigation graph

export interface Node {
  id: string;
  x: number;
  y: number;
  floor: number;
  type?: string; // door, corridor, lift, etc.
}

export interface Edge {
  from: string;
  to: string;
  weight: number; // distance or time
}

export interface Graph {
  nodes: Node[];
  edges: Edge[];
}
