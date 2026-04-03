import * as schema from "@/services/db_schema";
import { useFocusEffect } from "@react-navigation/native";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React, { useCallback, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Translate } from "../../models/Translate";
import { getAllTranslations, removeTranslate } from "../../services/db_orm";

export default function history() {
  const sqliteContext = useSQLiteContext();
  const db = useMemo(() => drizzle(sqliteContext, { schema }), [sqliteContext]);

  const [history, setHistory] = useState<Translate[]>([]);

  useFocusEffect(
    useCallback(() => {
      const GetHistory = async () => {
        const history = await getAllTranslations(db);
        setHistory(history);
      };

      GetHistory();
    }, []),
  );

  const deleteTranslate = async (id: number) => {
    await removeTranslate(db, id);
    setHistory(history.filter((item) => item.id !== id));
  };

  const showMessage = (id: number) => {
    Alert.alert("Ви бажаєтет видалити цей переклад з історії " + "", "", [
      {
        text: "Так",
        onPress: () => {
          deleteTranslate(id);
          console.log("Видалення підтвердженоо");
        },
      },
      {
        text: "Ні",
        onPress: () => console.log("Видалення скасовано"),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.titleText}>Мої переклади</Text>
      </View>
      <ScrollView>
        {history.length === 0 ? (
          <Text style={styles.loadingText}>
            Історія порожня або завантажується...
          </Text>
        ) : (
          history.map((item: Translate) => (
            <Pressable key={item.id} onPress={() => showMessage(item.id)}>
              <View style={styles.historyItem}>
                <Text style={styles.originalText}>({item.from}): {item.originalText}</Text>
                <Text style={styles.translatedText}>({item.to}): {item.translatedText}</Text>
                <Text style={styles.translatedText}>{item.translationDate.toLocaleTimeString()} : {item.translationDate.toLocaleDateString()}</Text>
              </View>
            </Pressable>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 63,
  },
  historyItem: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
    width: 360,
  },
  originalText: { fontSize: 14, color: "#666" },
  translatedText: { fontSize: 16, fontWeight: "bold", color: "#000" },
  loadingText: { textAlign: "center", marginTop: 20, color: "#999" },
  headerBox: {
    paddingBottom: 10,
    alignItems: "center",
  },
  titleText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
});