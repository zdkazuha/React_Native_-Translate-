CREATE TABLE `translationHistory` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`originalText` text NOT NULL,
	`translatedText` text NOT NULL,
	`from` text NOT NULL,
	`to` text NOT NULL,
	`translationDate` text NOT NULL
);
