// src/screens/MapScreen.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import MapView, { Marker, Polyline, Region } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

const MapScreen: React.FC = () => {
  const [region, setRegion] = useState<Region>({
    latitude: 37.4219999, // sample coords (Googleplex)
    longitude: -122.0840575,
    latitudeDelta: 0.002,
    longitudeDelta: 0.002,
  });

  const [userLocation, setUserLocation] = useState({
    latitude: 37.4219999,
    longitude: -122.0840575,
  });

  const [route, setRoute] = useState<{ latitude: number; longitude: number }[]>(
    [],
  );

  useEffect(() => {
    // TODO: Replace with indoor positioning from services/positioning/
    const mockUserLocation = {
      latitude: 37.422,
      longitude: -122.084,
    };
    setUserLocation(mockUserLocation);

    // TODO: Replace with routing algorithm result
    const mockRoute = [
      { latitude: 37.422, longitude: -122.084 },
      { latitude: 37.4225, longitude: -122.0835 },
      { latitude: 37.423, longitude: -122.083 },
    ];
    setRoute(mockRoute);
  }, []);

  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={region} onRegionChange={setRegion}>
        {/* User Marker */}
        <Marker coordinate={userLocation} title="You" pinColor="blue" />

        {/* Route polyline */}
        {route.length > 0 && (
          <Polyline coordinates={route} strokeWidth={4} strokeColor="red" />
        )}
      </MapView>

      {/* Floating Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>📍 Center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>🔍 Search</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width,
    height,
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
