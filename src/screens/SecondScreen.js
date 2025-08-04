import React from 'react';
import { Text, Button } from 'react-native';
import Layout from "../components/layout.js"
import { useNavigation } from '@react-navigation/native';

export default function SecondScreen() {
  const navigation = useNavigation();

  return (
    <Layout>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>✨ Segunda Pantalla</Text>
      <Button title="Volver al Home" onPress={() => navigation.navigate('Home')} />
    </Layout>
  );
}
