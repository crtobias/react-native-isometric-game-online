import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Layout from "../components/layout";
import { useGame } from "../context/GameContext";
import { useUser } from "../context/UserContext";
import { useNavigation } from "@react-navigation/native";

const GameWorldScreen = () => {
  const navigation = useNavigation();
  const { player } = useUser();
  const {
    getWorldsByCreator,
    getWorldById,
  } = useGame();

  const [worlds, setWorlds] = useState([]);
  const Nickname = player.nickname;

  useEffect(() => {
    const fetchWorlds = async () => {
      try {
        const fetchedWorlds = await getWorldsByCreator(Nickname);
        setWorlds(fetchedWorlds);
      } catch (error) {
        console.error("Error al obtener los mundos:", error);
      }
    };

    fetchWorlds();
  }, []);

  const handleSelectWorld = async (worldId) => {
    try {
      await getWorldById(worldId);
      console.log(`Se cargaron los datos del mundo con ID: ${worldId}`);
      navigation.navigate("Farm");
    } catch (error) {
      console.error("Error al ingresar al mundo:", error);
    }
  };

  const handleReactivateWorld = (worldId) => {
    console.log(`Mundo activado: ${worldId}`);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.worldName}>{item?.nameWorld || "Nombre desconocido"}</Text>
      <Text style={styles.detail}>🎯 Dificultad: {item?.dificultad || "No especificada"}</Text>
      <Text style={styles.detail}>📌 Estado: {item?.Status || "No definido"}</Text>

      {item.Status === "Activo" ? (
        <TouchableOpacity style={styles.enterButton} onPress={() => handleSelectWorld(item.id)}>
          <Text style={styles.buttonText}>🌾 Ingresar al Mundo</Text>
        </TouchableOpacity>
      ) : (
        <>
          <Text style={styles.warning}>⚠ Mundo desactivado por inactividad</Text>
          <TouchableOpacity style={styles.reactivateButton} onPress={() => handleReactivateWorld(item.id)}>
            <Text style={styles.buttonText}>🔄 Reactivar</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );

  return (
    <Layout>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("Game")}>
          <Text style={styles.backText}>← Volver al Juego</Text>
        </TouchableOpacity>

        <Text style={styles.title}>🌍 Tus Mundos</Text>

        <FlatList
          data={worlds}
          keyExtractor={(item) =>
            item.id?.toString() || item.nameWorld || Math.random().toString()
          }
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
  },
  backButton: {
    marginBottom: 10,
    alignItems: "flex-start",
  },
  backText: {
    fontSize: 16,
    color: "#6a4d1f",
    fontWeight: "bold",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#5e462b",
  },
  list: {
    gap: 15,
  },
  card: {
    backgroundColor: "#fffbe6",
    borderWidth: 1,
    borderColor: "#d5c1a5",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  worldName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3a2c1c",
    marginBottom: 5,
  },
  detail: {
    fontSize: 14,
    color: "#4b3d29",
    marginBottom: 3,
  },
  warning: {
    fontSize: 13,
    color: "#c9302c",
    marginTop: 10,
    marginBottom: 5,
  },
  enterButton: {
    backgroundColor: "#84c784",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  reactivateButton: {
    backgroundColor: "#f0ad4e",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    color: "#fff",
  },
});

export default GameWorldScreen;
