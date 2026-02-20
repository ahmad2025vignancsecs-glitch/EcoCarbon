import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "ecocarbon.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initSchema(db);
  }
  return db;
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS aqi_readings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      time TEXT NOT NULL,
      aqi INTEGER NOT NULL,
      nox INTEGER NOT NULL,
      co2 INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gas_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      label TEXT NOT NULL,
      value TEXT NOT NULL,
      unit TEXT NOT NULL,
      change TEXT NOT NULL,
      color TEXT NOT NULL,
      icon TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS capture_hubs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      status TEXT NOT NULL,
      fill INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS hotspots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      x REAL NOT NULL,
      y REAL NOT NULL,
      size INTEGER NOT NULL,
      color TEXT NOT NULL,
      label TEXT NOT NULL,
      aqi INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS eco_nodes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      node_id TEXT NOT NULL,
      distance TEXT NOT NULL,
      aqi INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS capture_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      co2_captured REAL NOT NULL,
      co2_unit TEXT NOT NULL,
      fuel_produced INTEGER NOT NULL,
      fuel_unit TEXT NOT NULL,
      active_vehicles INTEGER NOT NULL,
      vehicle_unit TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS logistics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      truck_id TEXT NOT NULL,
      from_node TEXT NOT NULL,
      to_dest TEXT NOT NULL,
      status TEXT NOT NULL,
      eta TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      severity TEXT NOT NULL DEFAULT 'warning',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}
