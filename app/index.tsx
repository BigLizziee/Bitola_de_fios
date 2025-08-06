import { useState } from "react";
import { Text, View, Button } from "react-native";
import { StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#efefef",
  },
  title: {
    fontSize: 26,
    color: "#AA2200",
    fontWeight: "bold",
  },
  text: {
    fontSize: 20,
    color: "#121212",
  },
  input: {
    width: "80%",
    borderColor: "#000",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff"
  }
});

export default function Index() {
  const [corrente, setCorrente] = useState("");
  const [distancia, setDistancia] = useState("");
  const [bitola110, setBitola110] = useState(0);
  const [bitola220, setBitola220] = useState(0);

  const calcularBitola = () => {
    const I = parseFloat(corrente);
    const D = parseFloat(distancia);

    // Cálculo da bitola para 110V e 220V
    const bitola110 = (2 * I * D) / 294.64;
    const bitola220 = (2 * I * D) / 510.4;

    setBitola110(bitola110.toFixed(2)); 
    setBitola220(bitola220.toFixed(2)); 
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de Bitola de Fio</Text>
      <TextInput
        placeholder="Corrente em Ampères"
        style={styles.input}
        value={corrente}
        onChangeText={setCorrente}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Distância em Metros"
        style={styles.input}
        value={distancia}
        onChangeText={setDistancia}
        keyboardType="numeric"
      />
      <Button
        title="Calcular Bitola"
        onPress={calcularBitola}
      />
      <Text style={styles.text}>Bitola para 110V: {bitola110} mm²</Text>
      <Text style={styles.text}>Bitola para 220V: {bitola220} mm²</Text>
    </View>
  );
}
