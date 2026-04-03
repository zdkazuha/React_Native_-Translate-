import { StyleSheet, Text, View } from "react-native";

export default function translate() {
  return (
    <View style={styles.container}>
      <Text>Translate Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
});
