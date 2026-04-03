import { Translate } from "../models/Translate"; 
import * as schema from "@/services/db_schema";
import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { SQLiteDatabase } from "expo-sqlite";
import { translationTable } from "./db_schema"; 
import { eq } from 'drizzle-orm';

type DrizzleDb = ExpoSQLiteDatabase<typeof schema> & {
  $client: SQLiteDatabase;
};

export async function addTranslate(
  db: DrizzleDb, 
  originalText: string, 
  translatedText: string, 
  from: string, 
  to: string, 
  translationDate: Date
): Promise<Translate> {
  const dateStr = translationDate.toISOString();
  
  const result = await db.insert(translationTable).values({ 
    originalText, 
    translatedText, 
    from, 
    to, 
    translationDate: dateStr 
  });

  return { 
    id: Number(result.lastInsertRowId), 
    originalText, 
    translatedText, 
    from, 
    to, 
    translationDate 
  } as Translate;
}

export async function removeTranslate(db: DrizzleDb, id: number): Promise<void> {
  await db.delete(translationTable).where(eq(translationTable.id, id));
}

export async function updateTranslate(db: DrizzleDb, item: Translate): Promise<Translate> {
  await db.update(translationTable)
    .set({ 
      originalText: item.originalText, 
      translatedText: item.translatedText, 
      from: item.from, 
      to: item.to, 
      translationDate: item.translationDate.toISOString() 
    })
    .where(eq(translationTable.id, item.id));
    
  return item;
}

export async function getAllTranslations(db: DrizzleDb): Promise<Translate[]> {
  const result = await db.select().from(translationTable).all();
  
  return result.map(row => ({
    ...row,
    translationDate: new Date(row.translationDate)
  })) as Translate[];
}