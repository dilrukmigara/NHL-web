import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';
export const store=sqliteTable("store",{id:integer("id").primaryKey(),owner:text("owner").notNull(),data:text("data").notNull(),version:integer("version").notNull()})
