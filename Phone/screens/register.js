import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import API from "../services/api";
import * as Device from "expo-device";

export default function Register({ navigation }) {
  const [form, setForm] = useState({
    name: "",
    roll_no: "",
    phone: "",
    email: "",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleRegister = async () => {
    try {
      const device_id =
        Device.osInternalBuildId || Device.modelName || "unknown";

      const payload = {
        ...form,
        device_id,
      };

      const res = await API.post("/register", payload);

      Alert.alert("Success", res.data.msg);

      navigation.navigate("Login");
    } catch (err) {
      Alert.alert("Error", "Registration Failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register 🚀</Text>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={(t) => handleChange("name", t)}
      />

      <TextInput
        placeholder="Roll No"
        style={styles.input}
        onChangeText={(t) => handleChange("roll_no", t)}
      />

      <TextInput
        placeholder="Phone"
        style={styles.input}
        keyboardType="phone-pad"
        onChangeText={(t) => handleChange("phone", t)}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        onChangeText={(t) => handleChange("email", t)}
      />

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          Submit
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#6786cf",
  },
  title: {
    fontSize: 28,
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#1e293b",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    color: "#fff",
  },
  btn: {
    backgroundColor: "#3b82f6",
    padding: 15,
    alignItems: "center",
    borderRadius: 10,
    marginTop: 10,
  },
});