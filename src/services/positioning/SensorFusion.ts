// services/positioning/SensorFusion.ts
// Combines Wi-Fi RTT, BLE, AR, and IMU sensors with Kalman filter

import { Position } from './WifiRTT';
import { getWifiRTTPosition } from './WifiRTT';
import { getBLEPosition } from './BLE';
import { getARPosition } from './ARPositioning';

export const getFusedPosition = async (): Promise<Position> => {
  const [wifi, ble, ar] = await Promise.all([
    getWifiRTTPosition(),
    getBLEPosition(),
    getARPosition(),
  ]);

  // Simple averaging (replace with Kalman filter later)
  return {
    x: (wifi.x + ble.x + ar.x) / 3,
    y: (wifi.y + ble.y + ar.y) / 3,
    floor: wifi.floor, // TODO: infer floor better
    accuracy: (wifi.accuracy + ble.accuracy + ar.accuracy) / 3,
  };
};
