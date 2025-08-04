import React from 'react';
import { Text, Button } from 'react-native';
import Layout from '../components/layout.js';
import { useNavigation } from '@react-navigation/native';
import { useGame } from '../context/GameContext.js';

export default function HomeScreen() {
  const navigation = useNavigation();
 const { ejemplo , setEjemplo } = useGame();


//eliminada proximamente
 

  return (
    <Layout>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>🏡 Home Screen</Text>
      <Button title="Ir a la Segunda Pantalla" onPress={() => navigation.navigate('Second')} />
      <Button title="Farm go" onPress={() => navigation.navigate('Farm')} />
      <Button title="GameHome" onPress={() => navigation.navigate('Game')} />
    </Layout>
  );
}
