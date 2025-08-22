// services/api/index.ts
// Handles backend API calls (Supabase/Firebase/Postgres)

export const fetchBuildingMap = async (buildingId: string) => {
  // TODO: replace with real API call
  return {
    id: buildingId,
    name: 'Demo Mall',
    floors: 3,
  };
};

export const sendUserPosition = async (
  buildingId: string,
  x: number,
  y: number,
  floor: number,
) => {
  // TODO: send to backend
  console.log(`Position sent: (${x}, ${y}, floor ${floor}) for ${buildingId}`);
};
