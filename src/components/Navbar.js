import { StyleSheet, View, Text } from "react-native";

const Navbar = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎮 Game - v0.0.0</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: "#F5E7C5",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    borderBottomWidth: 1,
    borderBottomColor: "#d4c29a",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#5E462B",
  },
});

export default Navbar;
