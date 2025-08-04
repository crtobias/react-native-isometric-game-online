import { View, StyleSheet, TouchableOpacity, Image, Text, ScrollView } from "react-native";
import { useGame } from "../context/GameContext";
import { useUser } from "../context/UserContext";

// estas imagenes son solo para los botones del Menu hay que cambiarlo por mejores icons en un futuro
import grassImg from "../assets/map/Grass1.png";
import dirtImg from "../assets/map/Dirt1.png";
import farmlandImg from "../assets/map/Farmland1.png";
import trigoImg from "../assets/map/Wheat3.png";
import deleteImg from "../assets/icons/pick.png";
import base from "../assets/map/Dirt1.png";
import gota from "../assets/icons/gota.png";

import carrot from "../assets/map/Carrot3.png"
import potato from "../assets/map/Potato3.png"

export default function EditMenu({ type, fila, columna }) {
  const {
    world,
    updateGridValue,
    updateGridObjectOnly,
    DeleteGridCell,
    regarPlanta,
    updateGridSeedOnly,
    storage,
    AddCheck
  } = useGame();

  const {
    user
  } = useUser();


  console.log("el storage Contiene : ", storage);
  console.log("usuario: ", user);





  const IdWorld = world.id;

  const handleUpdateGrid = (nuevoDato) => {
    updateGridValue(type, IdWorld, fila, columna, nuevoDato);
    AddCheck(world.id, user.uid)
    console.log(world.id, user.uid);
  };

  const handleUpdateGridObj = (nuevoDato) => {
    updateGridObjectOnly(type, IdWorld, fila, columna, nuevoDato);
    AddCheck(world.id, user.uid)
    console.log(world.id, user.uid);
  };

  const handleUpdateSeedObj = (nuevoDato) => {
    updateGridSeedOnly(type, IdWorld, fila, columna, nuevoDato);
    AddCheck(world.id, user.uid)
    console.log(world.id, user.uid);
  };

  const handleRegarPlant = () => {
    regarPlanta(type, IdWorld, fila, columna);
    AddCheck(world.id, user.uid)
    console.log(world.id, user.uid);
  };

  const handleDelete = () => {
    DeleteGridCell(type, IdWorld, fila, columna);
    AddCheck(world.id, user.uid)
    console.log(world.id, user.uid);
  };

  const buttons = [
    { name: "Delete", image: deleteImg, action: handleDelete },
    { name: "Grass", tile: "grass", image: grassImg, action: () => handleUpdateGrid({ tile: "grass" }) },
    { name: "Dirt", tile: "dirt", image: dirtImg, action: () => handleUpdateGrid({ tile: "dirt" }) },
    { name: "Farmland", tile: "farmland", image: farmlandImg, action: () => handleUpdateGrid({ tile: "farmland" }) },


    { name: "Spray", image: gota, action: handleRegarPlant },

    {
      name: "Wheat",
      tile: "wheatSeed",
      image: trigoImg,
      action: () =>
        handleUpdateSeedObj({
          tile: "wheatSeed",
          plantedAt: Date.now(),
          delay: 0.01,
          stages: ["wheatSeed", "wheat1", "wheat2"],
        }),
    },

    {
      name: "Potato",
      tile: "Potato1",
      image: potato,
      action: () =>
        handleUpdateSeedObj({
          tile: "Potato1",
          plantedAt: Date.now(),
          delay: 0.01,
          stages: ["Potato1", "Potato2", "Potato3"],
        }),
    },

    {
      name: "Carrot",
      tile: "Carrot1",
      image: carrot,
      action: () =>
        handleUpdateSeedObj({
          tile: "Carrot1",
          plantedAt: Date.now(),
          delay: 0.01,
          stages: ["Carrot1", "Carrot2", "Carrot3"],
        }),
    },
  ];


  const filteredButtons = buttons.filter(btn => {
    // Mostrar si no requiere un tile o si hay stock en el storage
    return !btn.tile || (storage[btn.tile] && storage[btn.tile] > 0);
  });

  return (
    <View style={styles.menuContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filteredButtons.map((btn, index) => (
          <View key={btn.name || index} style={styles.Container}>
            <Text>{btn.name}</Text>
            <EditButton key={index} image={btn.image} onPress={btn.action} />
          </View>
        ))}

      </ScrollView>
    </View>
  );
}

function EditButton({ image, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Image source={image} style={styles.icon} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    backgroundColor: "#ffffffee",
    borderTopWidth: 1,
    borderColor: "#ccc",
    height: 90,
    zIndex: 1000,
    margin: 25,
    borderWidth: 2,
    borderColor: "#AD9869",
    borderRadius: 15,
    borderTopWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4, 
  },
  Container: {
    flexDirection: "column",
  },
  scrollContent: {
    margin: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  button: {
    width: 60,
    height: 60,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    marginRight: 10,
    justifyContent: "center",
    color: '#4B3F2F',
    alignItems: "center",
  },
  icon: {
    width: 40,
    height: 40,
  },
});
