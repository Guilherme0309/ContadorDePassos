import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import useStepController from "../controllers/stepController";

export default function StepView() {
  const { passos, valorX, reset } = useStepController();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contador de Passos</Text>
      <Text style={styles.passos}>{passos}</Text>
      <Text style={styles.info}>Eixo X: {valorX.toFixed(2)}</Text>

      <TouchableOpacity style={styles.button} onPress={reset}>
        <Text style={styles.buttonText}>Resetar</Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Soma +1 passo a cada 0.5s se o eixo X for maior que 0.10
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff"
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  passos: {
    fontSize: 64,
    fontWeight: "700",
    color: "#2196F3",
    marginBottom: 20,
  },
  info: {
    fontSize: 16,
    color: "#ccc",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#f32121ff",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  note: {
    marginTop: 30,
    fontSize: 12,
    color: "#bbb",
    textAlign: "center",
    width: "80%",
  },
});
