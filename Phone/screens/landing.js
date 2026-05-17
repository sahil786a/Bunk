import React from "react";
import { View, Text, Button, } from "react-native";

export default function Landing({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        kabeer
        
      </Text>

      <Button
        title="Register"
        onPress={() => navigation.navigate("Register")}
      />

      <Button
        title="Login"
        onPress={() => navigation.navigate("Login")}
      />

    </View>
  );
}