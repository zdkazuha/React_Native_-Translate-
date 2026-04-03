import { SQLiteDatabase } from "expo-sqlite";
import { Translate } from "../models/Translate";

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const DATABASE_VERSION = 1;

  const result = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  let currentDbVersion = result?.user_version ?? 0;

  if (currentDbVersion >= DATABASE_VERSION) return;

  if (currentDbVersion === 0) {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS translationHistory (
        id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, 
        originalText TEXT NOT NULL, 
        translatedText TEXT NOT NULL,
        "from" TEXT NOT NULL,
        "to" TEXT NOT NULL,
        translationDate TEXT NOT NULL
      );
    `);

    await db.runAsync(
      `INSERT INTO translationHistory (originalText, translatedText, "from", "to", translationDate) VALUES (?, ?, ?, ?, ?);`,
      ["Hello", "Привіт", "en", "uk", new Date().toISOString()],
    );
  }

  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}

export async function addTranslate(
  db: SQLiteDatabase,
  originalText: string,
  translatedText: string,
  from: string,
  to: string,
  translationDate: Date,
): Promise<Translate> {
  const result = await db.runAsync(
    `INSERT INTO translationHistory (originalText, translatedText, "from", "to", translationDate) VALUES (?, ?, ?, ?, ?);`,
    [originalText, translatedText, from, to, translationDate.toISOString()],
  );

  return {
    id: result.lastInsertRowId,
    originalText,
    translatedText,
    from,
    to,
    translationDate,
  } as Translate;
}

export async function deleteTranslate(db: SQLiteDatabase, id: number) {
  await db.runAsync(`DELETE FROM translationHistory WHERE id = ?;`, [id]);
}

export async function getTranslateds(db: SQLiteDatabase) {
  const rows = await db.getAllAsync<any>(
    "SELECT * FROM translationHistory ORDER BY id DESC;",
  );

  return rows.map((row) => ({
    ...row,
    translationDate: new Date(row.translationDate),
  })) as Translate[];
}
