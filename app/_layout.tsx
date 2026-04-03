import { Stack } from "expo-router";

import { SQLiteProvider } from "expo-sqlite";

import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import * as SQLite from "expo-sqlite";
import migrations from "../drizzle/migrations";

const DATABASE_NAME = "translationHistory.db";

export default function RootLayout() {
  const expo = SQLite.openDatabaseSync("DATABASE_NAME");
  const db = drizzle(expo);
  const { success, error } = useMigrations(db, migrations);

  if (error) {
    console.error("Drizzle Migration Error:", error);
  }

  return (
    <SQLiteProvider databaseName={DATABASE_NAME}>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ title: "Home", headerShown: false }}
        ></Stack.Screen>
      </Stack>
    </SQLiteProvider>
  );
}