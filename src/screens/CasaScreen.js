import { View, StyleSheet, ImageBackground } from "react-native";
import RenderMap from "../components/RenderMap";
import { useGame } from "../context/GameContext";
import LayoutDos from "../components/layoutDos";
import cielo from "../assets/cielo.jpg";

const CasaScreen = () => {
  const { home } = useGame();

  if (!home) {
    return (
      <LayoutDos>
        <View style={styles.loaderContainer}>
          {/* Podrías agregar un loader aquí si querés */}
        </View>
      </LayoutDos>
    );
  }

  return (
    <LayoutDos>
      <ImageBackground source={cielo} style={styles.background} resizeMode="cover">
        <View style={styles.overlay} />
        <View style={styles.content}>
          <RenderMap mapa={home} mapWidth={home.width} mapHeight={home.height} />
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
    position: "relative",
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)", // negro semi-transparente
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
    backgroundColor: "#456",
  },
});

export default CasaScreen;
