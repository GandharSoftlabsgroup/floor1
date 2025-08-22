// services/map/MapDatabase.ts
// In-memory or local storage for maps + POIs

import { Graph } from '../routing/Graph';
import { POI } from './POIExtractor';

interface MapDB {
  [buildingId: string]: { graph: Graph; pois: POI[] };
}

const database: MapDB = {};

export const saveMap = (buildingId: string, graph: Graph, pois: POI[]) => {
  database[buildingId] = { graph, pois };
};

export const loadMap = (buildingId: string) => {
  return database[buildingId];
};
