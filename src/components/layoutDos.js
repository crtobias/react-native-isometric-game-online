
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image, StatusBar, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Farm from "../assets/icons/Farm.png";
import Home from "../assets/icons/casa.png";
import Market from "../assets/icons/shop.png";
import Pets from "../assets/icons/pet.png";
import Exit from "../assets/icons/exit.png";

import Vida from "../assets/icons/heart1.png";
import Racha from "../assets/icons/racha1.png";
import Dias from "../assets/icons/calendar1.png";
import Token from "../assets/icons/Token.png"

import { useGame } from '../context/GameContext';

export default function LayoutDos({ children }) {
  const navigation = useNavigation();
  const { world } = useGame();

  return (
    <View style={styles.container}>
      <StatusBar hidden={false} barStyle="light-content" backgroundColor="#333" />

      <View style={styles.navbar}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Farm")}>
          <Image source={Farm} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Casa")}>
          <Image source={Home} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Shop")}>
          <Image source={Market} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Pets")}>
          <Image source={Pets} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Game")}>
          <Image source={Exit} style={styles.icon} />
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItemRow}>
          <Image source={Vida} style={styles.statIcon} />
          <Text style={styles.statText}>{world.Life}</Text>
        </View>

        <View style={styles.statItemRow}>
          <Image source={Dias} style={styles.statIcon} />
          <Text style={styles.statText}>{world.day}</Text>
        </View>

        <View style={styles.statItemRow}>
          <Image source={Racha} style={styles.statIcon} />
          <Text style={styles.statText}>{world.racha}</Text>
        </View>

        <View style={styles.statItemRow}>
          <Image source={Token} style={styles.statIcon} />
          <Text style={styles.statText}>{world.Gold}</Text>
        </View>
      </View>

      <View style={styles.flexibleContent}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#4E3D16',
  },
  navbar: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffffee',
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#D4C4A0',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 1000,
  },
  stats: {
    position: 'absolute',
    top: 90,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffffee',
    padding: 4,
    borderWidth: 2,
    borderColor: '#D4C4A0',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 1000,
  },
  statItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  statText: {
    marginLeft: 6,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#8B6A2F',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  button: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  icon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  flexibleContent: {
    flex: 1,
  },
});
