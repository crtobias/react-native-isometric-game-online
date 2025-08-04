import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import LayoutDos from "../components/layoutDos";
import { useGame } from "../context/GameContext";
import { useState } from "react";
import PetStore from "../components/PetStore";
import MyPets from "../components/MyPets";

const PetsScreen = () => {
  const { pets, createPetRTDB, world } = useGame();

  //hacer este handle en la tienda
  const handleAdopt = (name, type, food) => {
    createPetRTDB(world.id, name, type, food);
  };

  return (
    <LayoutDos>
      <View style={styles.container}>
          <MyPets pets={pets} />
      </View>
    </LayoutDos>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#223",
    paddingVertical: 10,
  },
  navButton: { padding: 10 },
  navText: { color: "white", fontSize: 16 },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#0f0",
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: "#FDF6E3",
    alignItems: 'center',
    padding: 20,
  },
});

export default PetsScreen;
