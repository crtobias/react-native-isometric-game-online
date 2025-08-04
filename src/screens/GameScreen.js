import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Layout from "../components/layout";

const GameScreen = () => {
  const navigation = useNavigation();

  return (
    <Layout>
      <View style={styles.container}>
        <Text style={styles.title}>¡Bienvenido al juego!</Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('GameCreate')}>
          <Text style={styles.buttonText}>🌍 Crear Mundo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Solicitudes')}>
          <Text style={styles.buttonText}>📨 Ver Solicitudes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Mundos')}>
          <Text style={styles.buttonText}>🗺️ Ver Mundos</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 100,
    alignItems: 'center',
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
    color: '#333',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
