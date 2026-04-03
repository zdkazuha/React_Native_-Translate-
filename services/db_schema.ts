import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const translationTable = sqliteTable("translationHistory", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  originalText: text("originalText").notNull(),
  translatedText: text("translatedText").notNull(),
  from: text("from").notNull(),
  to: text("to").notNull(),
  translationDate: text("translationDate").notNull(),
});

export type TranslationTable = typeof translationTable.$inferSelect;