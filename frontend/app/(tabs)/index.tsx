import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TextInput, ImageBackground } from 'react-native';
import { Text, Button } from 'react-native-paper';
import api from '@/axiosConfig';

export default function HomeScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState({
    temp: 25,
    condition: 'Sunny',
  });

  const getCities = async () => {
    try {
      const { data } = await api.get(`/current.json`, { params: { q: 'London' } });
      console.log(`data`, data);
    } catch (error: any) {
      console.log(`error`, error);
    } finally {
    }
  };

  useEffect(() => {
    getCities();
  }, []);

  return (
    <ImageBackground source={require('../../assets/images/sunny-bg.jpg')} style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput placeholder='Enter city' style={styles.input} value={city} onChangeText={setCity} />
        <Button mode='contained' onPress={() => console.log('Search city')}>
          Search
        </Button>
      </View>

      <View style={styles.weatherContainer}>
        <Text variant='titleLarge' style={styles.cityText}>
          {city || 'City Name'}
        </Text>
        <Text variant='displayLarge' style={styles.tempText}>
          {weather.temp}°C
        </Text>
        <Text variant='titleMedium' style={styles.conditionText}>
          {weather.condition}
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  searchContainer: {
    marginTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 15,
    borderRadius: 10,
    marginRight: 10,
    height: 50,
  },
  weatherContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cityText: {
    color: '#fff',
  },
  tempText: {
    color: '#fff',
  },
  conditionText: {
    color: '#fff',
  },
});
