import * as schema from "@/services/db_schema";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "../../api/axios";
import TranslateForm from "../../components/TranslateForm";
import { addTranslate } from "../../services/db_orm";

export default function MainTranslateScreen() {
  const sqliteContext = useSQLiteContext();
  const db = useMemo(() => drizzle(sqliteContext, { schema }), [sqliteContext]);

  const [translate, setTranslate] = useState("");

  const FetchTranslate = async (text: string, from: string, to: string) => {
    if (!text.trim()) {
      setTranslate("");
      return;
    }

    try {
      const response = await axios.get("/get", {
        params: {
          q: text,
          langpair: `${from}|${to}`,
          mt: 1,
        },
      });

      const translation = response.data.responseData.translatedText;
      setTranslate(translation);

      await addTranslate(db, text, translation, from, to, new Date()).then(
        (createdTranslate) => {
          console.log(`Translate added: ${createdTranslate}`);
        },
      );

      console.log("Результат:", translation);
    } catch (error) {
      console.error("Помилка при перекладі:", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.mainContainer}>
        <View style={styles.headerBox}>
          <Text style={styles.titleText}>Мій Перекладач</Text>
        </View>

        <TranslateForm
          onTranslate={FetchTranslate}
          translatedResult={translate}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  mainContainer: {
    flex: 1,
  },
  headerBox: {
    paddingTop: 50,
    paddingBottom: 10,
    alignItems: "center",
  },
  titleText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
});