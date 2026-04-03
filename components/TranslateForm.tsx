import { ArrowLeftRight } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const languageList = [
  { label: "Українська", code: "uk" },
  { label: "English", code: "en" },
  { label: "Deutsch", code: "de" },
];

const TranslateForm = ({ onTranslate, translatedResult }: any) => {
  const [inputText, setInputText] = useState("");
  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("uk");

const handleSwitch = () => {
  const newFrom = toLang;
  const newTo = fromLang;
  const newText = translatedResult || "";

  setFromLang(newFrom);
  setToLang(newTo);

  if (translatedResult) {
    setInputText(newText);
    onTranslate(newText, newFrom, newTo);
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.label}>З мови:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {languageList.map((lang) => (
              <TouchableOpacity
                key={`from-${lang.code}`}
                onPress={() => setFromLang(lang.code)}
                style={[
                  styles.langBadge,
                  fromLang === lang.code && styles.activeBadge,
                ]}
              >
                <Text
                  style={
                    fromLang === lang.code
                      ? styles.activeText
                      : styles.inactiveText
                  }
                >
                  {lang.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Введіть текст..."
          multiline
          value={inputText}
          onChangeText={setInputText}
        />
      </View>

      <TouchableOpacity style={styles.switchButton} onPress={handleSwitch}>
        <ArrowLeftRight color="#fff" size={20} />
        <Text style={styles.switchText}>Поміняти місцями</Text>
      </TouchableOpacity>

      <View style={[styles.card, styles.resultCard]}>
        <View style={styles.header}>
          <Text style={styles.label}>На мову:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {languageList.map((lang) => (
              <TouchableOpacity
                key={`to-${lang.code}`}
                onPress={() => setToLang(lang.code)}
                style={[
                  styles.langBadge,
                  toLang === lang.code && styles.activeBadge,
                ]}
              >
                <Text
                  style={
                    toLang === lang.code
                      ? styles.activeText
                      : styles.inactiveText
                  }
                >
                  {lang.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        <View style={styles.resultBox}>
          <Text
            style={
              translatedResult ? styles.resultText : styles.placeholderText
            }
          >
            {translatedResult || "Тут з'явиться переклад..."}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.translateBtn}
        onPress={() => onTranslate(inputText, fromLang, toLang)}
      >
        <Text style={styles.btnText}>Перекласти зараз</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TranslateForm;

const styles = StyleSheet.create({
  container: { width: "100%", padding: 10, marginTop: 50 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resultCard: { backgroundColor: "#f0f7ff" },
  header: { marginBottom: 10 },
  label: { fontSize: 12, color: "#666", marginBottom: 5, fontWeight: "bold" },
  langBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginRight: 8,
  },
  activeBadge: { backgroundColor: "#007AFF" },
  activeText: { color: "#fff", fontWeight: "bold" },
  inactiveText: { color: "#333" },
  input: {
    fontSize: 18,
    minHeight: 100,
    textAlignVertical: "top",
  },
  resultBox: { minHeight: 80, justifyContent: "center" },
  resultText: { fontSize: 18, color: "#000" },
  placeholderText: { color: "#aaa", fontStyle: "italic" },
  switchButton: {
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "#333",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 20,
  },
  switchText: { color: "#fff", marginLeft: 8, fontSize: 12 },
  translateBtn: {
    backgroundColor: "#007AFF",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});