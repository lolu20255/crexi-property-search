import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { join } from 'path';
import * as schema from './schema';

const dbPath = join(process.cwd(), 'apps/api/sqlite.db');
const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });

export type AppDatabase = typeof db;
