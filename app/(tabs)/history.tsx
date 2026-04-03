import { StyleSheet, Text, View } from "react-native";

export default function history() {
  return (
    <View style={styles.container}>
      <Text>History Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff0000",
    padding: 20,
  },
});
