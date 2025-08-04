import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Picker } from '@react-native-picker/picker';
import { useState } from "react";

const PetStore = ({ onAdopt }) => {
  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState("cat");
  const [petFood, setPetFood] = useState("fish");

  const handleAdopt = () => {
    if (!petName.trim()) return alert("Please enter a name for your pet");
    onAdopt(petName, petType, petFood);
    setPetName("");
    setPetType("cat");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adopt a Pet</Text>

      <TextInput
        style={styles.input}
        placeholder="Pet Name"
        value={petName}
        onChangeText={setPetName}
        placeholderTextColor="#aaa"
      />

      <View style={styles.pickerContainer}>
        <Picker selectedValue={petType} onValueChange={setPetType} style={styles.picker}>
          <Picker.Item label="Cat 🐱" value="cat" />
        </Picker>
      </View>

      <View style={styles.pickerContainer}>
        <Picker selectedValue={petFood} onValueChange={setPetFood} style={styles.picker}>
          <Picker.Item label="Fish" value="fish" />
        </Picker>
      </View>

      <TouchableOpacity onPress={handleAdopt} style={styles.buyButton}>
        <Text style={styles.buyText}>Adopt Pet</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', width: "100%" },
  title: { fontSize: 20, color: "#fff", marginBottom: 20 },
  input: {
    backgroundColor: "#fff", padding: 10, borderRadius: 8,
    width: "90%", marginBottom: 15, color: "#000",
  },
  pickerContainer: {
    backgroundColor: "#fff", borderRadius: 8,
    width: "90%", marginBottom: 20, overflow: "hidden",
  },
  picker: { width: "100%", height: 50, color: "#000" },
  buyButton: { backgroundColor: "#0f0", padding: 10, borderRadius: 8 },
  buyText: { fontWeight: "bold", color: "#000" },
});

export default PetStore;
