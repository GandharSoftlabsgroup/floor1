// services/map/POIExtractor.ts
// Extracts shops, restrooms, exits from map metadata

export interface POI {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  floor: number;
}

export const extractPOIs = (mapData: any): POI[] => {
  console.log('Extracting POIs from:', mapData); // prevents unused var error
  // TODO: extract from CAD/BIM metadata
  return [
    {
      id: 'poi1',
      name: 'Restroom',
      category: 'facility',
      x: 5,
      y: 5,
      floor: 1,
    },
    { id: 'poi2', name: 'Shop A', category: 'shop', x: 15, y: 10, floor: 1 },
  ];
};
