import { View, Text, StyleSheet, Alert, ScrollView, TouchableOpacity } from "react-native";
import Layout from "../components/layout";
import { useNavigation } from "@react-navigation/native";
import { useGame } from "../context/GameContext";
import { useUser } from "../context/UserContext";
import { useEffect, useState } from "react";

const GameSolScreen = () => {
  const navigation = useNavigation();
  const { player } = useUser();
  const { getSolicitudes, CreateWorld, rejectSolicitud } = useGame();
  const [solicitudes, setSolicitudes] = useState([]);

  useEffect(() => {
    const loadSolicitudes = async () => {
      try {
        const data = await getSolicitudes(player.nickname);
        setSolicitudes(data);
      } catch (error) {
        console.error("Error cargando solicitudes:", error);
      }
    };

    loadSolicitudes();
  }, []);

  const handleAccept = async (solicitud) => {
    try {
      await CreateWorld(solicitud.FirstCreator, solicitud.SecondCreator, solicitud.NameWorld, solicitud.Dificultad);
      await rejectSolicitud(solicitud.id);
      setSolicitudes(prev => prev.filter(s => s.id !== solicitud.id));
      Alert.alert("✅ Éxito", "Solicitud aceptada y mundo creado.");
    } catch (error) {
      console.error("Error al aceptar solicitud:", error);
      Alert.alert("❌ Error", "No se pudo aceptar la solicitud.");
    }
  };

  const handleReject = async (solicitudId) => {
    try {
      await rejectSolicitud(solicitudId);
      setSolicitudes(prev => prev.filter(s => s.id !== solicitudId));
      Alert.alert("🗑️ Solicitud rechazada");
    } catch (error) {
      console.error("Error al rechazar solicitud:", error);
      Alert.alert("❌ Error", "No se pudo rechazar la solicitud.");
    }
  };

  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>📬 Solicitudes Recibidas</Text>
        {solicitudes.length === 0 ? (
          <Text style={styles.empty}>No hay solicitudes.</Text>
        ) : (
          solicitudes.map((solicitud) => (
            <View key={solicitud.id} style={styles.card}>
              <Text style={styles.text}><Text style={styles.label}>🌍 Mundo:</Text> {solicitud.NameWorld}</Text>
              <Text style={styles.text}><Text style={styles.label}>🎯 Dificultad:</Text> {solicitud.Dificultad}</Text>
              <Text style={styles.text}><Text style={styles.label}>👤 Solicitante:</Text> {solicitud.FirstCreator}</Text>
              <View style={styles.buttons}>
                <TouchableOpacity style={styles.acceptButton} onPress={() => handleAccept(solicitud)}>
                  <Text style={styles.buttonText}>Aceptar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.rejectButton} onPress={() => handleReject(solicitud.id)}>
                  <Text style={styles.buttonText}>Rechazar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("Game")}>
          <Text style={styles.backText}>← Volver al Juego</Text>
        </TouchableOpacity>
      </ScrollView>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5e462b",
    marginBottom: 15,
  },
  empty: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#777",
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
  text: {
    marginBottom: 6,
    fontSize: 15,
    color: "#4b3d29",
  },
  label: {
    fontWeight: "bold",
    color: "#3a2c1c",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  acceptButton: {
    backgroundColor: "#84c784",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },
  rejectButton: {
    backgroundColor: "#db6a6a",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  backButton: {
    marginTop: 20,
    alignItems: "center",
  },
  backText: {
    fontSize: 16,
    color: "#6a4d1f",
    fontWeight: "bold",
  },
});

export default GameSolScreen;
