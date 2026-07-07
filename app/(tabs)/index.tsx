import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter App</Text>

      <Text style={styles.counter}>{count}</Text>

      <View style={styles.row}>
        <Pressable
          style={[styles.button, styles.red]}
          onPress={() => {
            if (count > 0) setCount(count - 1);
          }}
        >
          <Text style={styles.buttonText}>-</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.green]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>

      <Pressable
        style={[styles.button, styles.blue, styles.reset]}
        onPress={() => setCount(0)}
      >
        <Text style={styles.buttonText}>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 30,
  },

  counter: {
    fontSize: 70,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 40,
  },

  row: {
    flexDirection: "row",
    gap: 20,
  },

  button: {
    width: 90,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
  },

  green: {
    backgroundColor: "#22C55E",
  },

  red: {
    backgroundColor: "#EF4444",
  },

  blue: {
    backgroundColor: "#2563EB",
  },

  reset: {
    width: 200,
    marginTop: 30,
  },

  buttonText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
});