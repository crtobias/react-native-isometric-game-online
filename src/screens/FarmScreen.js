import { View, StyleSheet, Text, ActivityIndicator, ImageBackground } from "react-native";
import RenderMap from "../components/RenderMap";
import { useGame } from "../context/GameContext";
import LayoutDos from "../components/layoutDos";
import cielo from "../assets/cielo.jpg";


const FarmScreen = () => {
  const { farm } = useGame();

  if (!farm) {
    return (
      <LayoutDos>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#00ff00" />
          <Text style={styles.loadingText}>Cargando granja...</Text>
        </View>
      </LayoutDos>
    );
  }

  return (
    <LayoutDos>
      <ImageBackground source={cielo} style={styles.background} resizeMode="cover">
  <View style={styles.overlay} />
  <View style={styles.content}>
    <RenderMap mapa={farm} mapWidth={farm.width} mapHeight={farm.height} />
  </View>
</ImageBackground>


    </LayoutDos>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",  // importante para superponer
  },
  
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)", // negro con 30% de opacidad
    // podés ajustar el color y la opacidad a tu gusto
  },
  
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#A6C3CE",
  },
  loadingText: {
    marginTop: 10,
    color: "#fff",
    fontSize: 18,
  },
});

export default FarmScreen;
