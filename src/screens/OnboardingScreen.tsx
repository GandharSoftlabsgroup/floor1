import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const OnboardingScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👋 Welcome to Nevigate</Text>
      <Text style={styles.subtitle}>
        Explore malls, airports, and hospitals with real-time indoor navigation.
      </Text>
      <Button title="Get Started" onPress={() => navigation.replace('Home')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF', // Tailwind's indigo-50
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subtitle: {
    textAlign: 'center',
    color: '#4B5563', // Tailwind's gray-600
    marginBottom: 24,
  },
});

export default OnboardingScreen;
