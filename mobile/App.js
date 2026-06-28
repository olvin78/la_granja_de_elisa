import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from "react-native";

import { getHealth } from "./src/services/api";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHealth() {
      try {
        const response = await getHealth();
        setData(response);
      } catch (err) {
        setError(err.message || "No se pudo conectar con Django");
      } finally {
        setLoading(false);
      }
    }

    loadHealth();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.card}>
        <Text style={styles.title}>La Granja de Elisa</Text>
        <Text style={styles.subtitle}>React Native + Django + Docker</Text>

        {loading ? <ActivityIndicator size="large" color="#2e7d32" /> : null}

        {data ? (
          <View style={styles.messageBox}>
            <Text style={styles.label}>Estado API</Text>
            <Text style={styles.message}>{data.message}</Text>
          </View>
        ) : null}

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.label}>Error</Text>
            <Text style={styles.error}>{error}</Text>
          </View>
        ) : null}

        <Text style={styles.hint}>
          Si usas un movil fisico, cambia EXPO_PUBLIC_API_URL por la IP local de tu equipo.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#f9fafb",
  },
  subtitle: {
    fontSize: 16,
    color: "#86efac",
  },
  messageBox: {
    backgroundColor: "#052e16",
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  errorBox: {
    backgroundColor: "#450a0a",
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  label: {
    color: "#cbd5e1",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  message: {
    color: "#dcfce7",
    fontSize: 18,
    fontWeight: "600",
  },
  error: {
    color: "#fecaca",
    fontSize: 16,
  },
  hint: {
    color: "#94a3b8",
    fontSize: 13,
    lineHeight: 20,
  },
});
