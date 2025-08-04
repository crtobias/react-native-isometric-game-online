import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useState, useEffect } from "react";
import tileImages from "../assets/tiles";
import { useGame } from "../context/GameContext";

import food from "../assets/icons/food.png";
import jabon from "../assets/icons/soap.png";
import happy from "../assets/icons/1.png";

const MyPets = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const {
    world,
    pets,
    feedPet,
    playWithPet,
    cleanPet,
    updatePetStatus,
    fakeOldTimestamps,
  } = useGame();

  const idWorld = world.id;

  useEffect(() => {
    if (!pets || pets.length === 0) return;

    const updateAllPets = async (id) => {
      await updatePetStatus(id);
    };

    updateAllPets(idWorld);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pets]);

  // Para evitar errores, chequeamos que pets exista y no esté vacío antes de calcular índices
  const nextPet = () => {
    if (!pets || pets.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % pets.length);
  };

  const prevPet = () => {
    if (!pets || pets.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + pets.length) % pets.length);
  };

  const handleFeed = async () => {
    if (!pets || pets.length === 0) return;
    await feedPet(idWorld, pets[currentIndex].id);
  };

  const handlePlay = async () => {
    if (!pets || pets.length === 0) return;
    await playWithPet(idWorld, pets[currentIndex].id);
  };

  const handleClean = async () => {
    if (!pets || pets.length === 0) return;
    await cleanPet(idWorld, pets[currentIndex].id);
  };

  const handleOldTime = async () => {
    if (!pets || pets.length === 0) return;
    await fakeOldTimestamps(idWorld, pets[currentIndex].id);
  };

  if (!pets || pets.length === 0) {
    return <Text style={{ color: "#fff" }}>You don't have any pets yet.</Text>;
  }

  const currentPet = pets[currentIndex];

  return (
    <View style={styles.fullScreenContainer}>
      <View style={styles.container}>
        <View style={styles.petCard}>
          <Text style={styles.petText}>
            🐾 {currentPet.name} ({currentPet.type})
          </Text>
          <Text style={styles.petText}>LvL : {currentPet.level}</Text>

          <View style={styles.statusRow}>
            <Image source={food} style={styles.statusIcon} />
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${currentPet.hunger}%`, backgroundColor: "#f39c12" },
                ]}
              />
            </View>
          </View>

          <View style={styles.statusRow}>
            <Image source={jabon} style={styles.statusIcon} />
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${currentPet.dirtiness}%`, backgroundColor: "#95a5a6" },
                ]}
              />
            </View>
          </View>

          <View style={styles.statusRow}>
            <Image source={happy} style={styles.statusIcon} />
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${currentPet.entertainment}%`, backgroundColor: "#2ecc71" },
                ]}
              />
            </View>
          </View>
        </View>

        <Image
          source={tileImages[currentPet.sprite]}
          style={styles.tileImage}
          resizeMode="contain"
        />

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleFeed}>
            <Text style={styles.btnText}>🍖 Feed</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={handleClean}>
            <Text style={styles.btnText}>🧼 Clean</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={handlePlay}>
            <Text style={styles.btnText}>🎮 Play</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn} onPress={handleOldTime}>
            <Text style={styles.btnText}>Pasar Tiempo</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.petText}>{currentPet.sprite}</Text>

        <View style={styles.carouselButtons}>
          <TouchableOpacity onPress={prevPet} style={styles.carouselBtn}>
            <Text style={styles.carouselBtnText}>⬅</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={nextPet} style={styles.carouselBtn}>
            <Text style={styles.carouselBtnText}>➡</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    backgroundColor: "#4E3D16", // igual que el layout
  },
  container: {
    alignItems: "center",
    width: "100%",
    padding: 20,
    paddingTop: 100,
  },
  petCard: {
    backgroundColor: "#ffffffee",
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#D4C4A0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    alignItems: "center",
    width: "90%",
    marginBottom: 20,
  },
  petText: {
    fontSize: 16,
    color: "#8B6A2F",
    fontWeight: "bold",
    marginVertical: 4,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  tileImage: {
    width: 200,
    height: 200,
    marginTop: 15,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
  },
  statusIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  progressBarBackground: {
    flex: 1,
    height: 18,
    backgroundColor: "#ddd",
    borderRadius: 9,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 9,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  actionBtn: {
    backgroundColor: "#D4C4A0",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    margin: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  btnText: {
    color: "#4E3D16",
    fontWeight: "bold",
    fontSize: 14,
  },
  carouselButtons: {
    position: "absolute",
    top: "50%",
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    zIndex: 10,
  },
  carouselBtn: {
    backgroundColor: "#D4C4A0",
    padding: 10,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  carouselBtnText: {
    color: "#4E3D16",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default MyPets;
