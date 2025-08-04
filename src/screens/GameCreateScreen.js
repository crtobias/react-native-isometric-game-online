import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from "react-native";
import Layout from "../components/layout";
import { useGame } from "../context/GameContext";
import { useUser } from "../context/UserContext";
import { useNavigation } from "@react-navigation/native";

const GameCreateScreen = () => {
  const { user, player } = useUser();
  const { CreateSolicitud } = useGame();
  const navigation = useNavigation();

  const [nameWorld, setNameWorld] = useState("");
  const [dificultad, setDificultad] = useState("");
  const [nameSecondPlayer, setNameSecondPlayer] = useState("");

  const handleCreate = async () => {
    if (!nameWorld || !dificultad || !nameSecondPlayer) {
      Alert.alert("Error", "Todos los campos son obligatorios.");
      return;
    }

    try {
      await CreateSolicitud(player.nickname, nameSecondPlayer, nameWorld, dificultad);
      Alert.alert("Éxito", "Solicitud creada correctamente.");
      navigation.navigate("Game");
    } catch (error) {
      console.error("Error al crear solicitud:", error);
      Alert.alert("Error", "No se pudo crear la solicitud.");
    }
  };

  return (
    <Layout>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("Game")}>
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Crear Mundo</Text>

        <Text style={styles.label}>🌍 Nombre del Mundo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: Mundo Fantasía"
          value={nameWorld}
          onChangeText={setNameWorld}
        />

        <Text style={styles.label}>🎯 Dificultad</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: fácil, media, difícil"
          value={dificultad}
          onChangeText={setDificultad}
        />

        <Text style={styles.label}>🤝 Segundo Jugador</Text>
        <TextInput
          style={styles.input}
          placeholder="Nickname del amigo"
          value={nameSecondPlayer}
          onChangeText={setNameSecondPlayer}
        />

        <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
          <Text style={styles.createButtonText}>Crear Mundo</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 20,
    backgroundColor: "#fff",
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    alignSelf: "center",
    marginBottom: 10,
    color: "#5e462b",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3a2c1c",
  },
  input: {
    borderWidth: 1,
    borderColor: "#c0a87d",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#fffbe6",
  },
  backButton: {
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  backButtonText: {
    fontSize: 16,
    color: "#4b3318",
  },
  createButton: {
    backgroundColor: "#d4a055",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  createButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default GameCreateScreen;
