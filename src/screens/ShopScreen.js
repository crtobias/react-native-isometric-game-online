import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useGame } from "../context/GameContext";
import LayoutDos from "../components/layoutDos";
import { useAlert } from "../context/AlertContext";

const ShopScreen = () => {
  const { shop, removeGoldWorld, modificarStorageRTDB, expandFarmMap, world } = useGame();
  const { showAlert } = useAlert();

  const handleBuy = async (item, price) => {
    console.log("Compraste:", item, " al precio de ", price);
    if (await removeGoldWorld(price)) {
      await modificarStorageRTDB(item, "sumar", 1);
      showAlert("Compra Realizada")
    } else {
      showAlert("Oro Insuficiente")
    }
  };

  const handleExpand = async (worldId) => {
    const expansionCost = 200;
    console.log(`Intentando expandir la granja ${worldId} por ${expansionCost} de oro`);

    if (await removeGoldWorld(expansionCost)) {
      await expandFarmMap(worldId);
      showAlert("Expansión realizada correctamente");
      
    } else {
      showAlert("Oro Insuficiente")
    }
  };

  return (
    <LayoutDos>
      <ScrollView contentContainerStyle={styles.container}>
        {Object.entries(shop).map(([itemName, itemValue], index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.title}>{itemName}</Text>
            <Text style={styles.price}>💰 Precio: {itemValue}</Text>
            <TouchableOpacity
              style={styles.buyButton}
              onPress={() => handleBuy(itemName, itemValue)}
            >
              <Text style={styles.buyButtonText}>Comprar</Text>
            </TouchableOpacity>
          </View>
        ))}
        <View style={styles.card}>
          <Text style={styles.title}>Expandir Mapa</Text>
          <Text style={styles.price}>💰 Costo: 50 de oro</Text>
          <TouchableOpacity
            style={styles.buyButton}
            onPress={() => handleExpand(world.id)}
          >
            <Text style={styles.buyButtonText}>Expandir Mapa</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LayoutDos>
  );
};

export default ShopScreen;


const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
    paddingTop: 150,
    backgroundColor:"#FDF6E3",
    minHeight:"100%",
  },
  card: {
    backgroundColor: "#fff8e1",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: "#ffecb3",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6d4c41",
    marginBottom: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: "500",
    color: "#8d6e63",
    marginBottom: 16,
  },
  buyButton: {
    backgroundColor: "#ffca28",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buyButtonText: {
    color: "#4e342e",
    fontSize: 16,
    fontWeight: "bold",
  },
});
