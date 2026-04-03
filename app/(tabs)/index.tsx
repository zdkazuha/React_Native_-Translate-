import { useRouter } from "expo-router";
import { Languages } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Languages size={80} color="#007AFF" style={{ marginBottom: 20 }} />

        <Text style={styles.title}>Вітаємо у перекладачі</Text>
        <Text style={styles.subtitle}>
          Ваш карманний перекладач.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/translate")}
        >
          <Text style={styles.buttonText}>Почати перекладати</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 15,
    width: "100%",
    alignItems: "center",
    shadowColor: "#007AFF",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});