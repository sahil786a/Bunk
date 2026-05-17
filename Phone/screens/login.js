import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import API from "../services/api";

export default function Login({ navigation }) {
  const [roll_no, setRollNo] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", {
        roll_no: roll_no,
      });

      Alert.alert("Success", "Login Done");

      navigation.navigate("Landing");
    } catch (err) {
      Alert.alert("Error", "Login Failed");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      
      <TextInput
        placeholder="Roll No"
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10,
          borderRadius: 10,
        }}
        onChangeText={setRollNo}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}