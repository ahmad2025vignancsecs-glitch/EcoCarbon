import { getDb } from "./database.js";

const db = getDb();

// Clear existing data
const tables = [
    "aqi_readings", "gas_stats", "capture_hubs",
    "hotspots", "eco_nodes", "capture_stats",
    "logistics", "alerts"
];
for (const table of tables) {
    db.exec(`DELETE FROM ${table}`);
}

// ── AQI Readings (time-series for Dashboard chart) ──
const insertReading = db.prepare(
    `INSERT INTO aqi_readings (time, aqi, nox, co2) VALUES (?, ?, ?, ?)`
);
const readings = [
    ["08:00", 110, 35, 520],
    ["10:00", 142, 42, 650],
    ["12:00", 164, 48, 720],
    ["14:00", 130, 38, 610],
    ["16:00", 155, 45, 680],
    ["18:00", 180, 55, 750],
    ["20:00", 120, 32, 540],
];
for (const r of readings) {
    insertReading.run(...r);
}

// ── Gas Stats (Dashboard stat cards) ──
const insertGas = db.prepare(
    `INSERT INTO gas_stats (label, value, unit, change, color, icon) VALUES (?, ?, ?, ?, ?, ?)`
);
const gasStats = [
    ["NOx Level", "42", "ppm", "+5%", "#f87171", "Activity"],
    ["CO₂ Level", "650", "ppm", "-2%", "#60a5fa", "Zap"],
    ["PM2.5", "78", "µg/m³", "+12%", "#fbbf24", "Wind"],
    ["SO₂ Level", "18", "ppm", "-8%", "#34d399", "Activity"],
];
for (const g of gasStats) {
    insertGas.run(...g);
}

// ── Capture Hubs (Dashboard sidebar) ──
const insertHub = db.prepare(
    `INSERT INTO capture_hubs (name, city, status, fill) VALUES (?, ?, ?, ?)`
);
const hubs = [
    ["Node ER_1023", "New Delhi", "Active", 82],
    ["Node ER_1045", "Mumbai", "Idle", 45],
    ["Node ER_1089", "Bangalore", "Active", 95],
    ["Node ER_1102", "Chennai", "Warning", 98],
];
for (const h of hubs) {
    insertHub.run(...h);
}

// ── Map Hotspots ──
const insertHotspot = db.prepare(
    `INSERT INTO hotspots (x, y, size, color, label, aqi) VALUES (?, ?, ?, ?, ?, ?)`
);
const hotspots = [
    [30, 40, 100, "rgba(239, 68, 68, 0.4)", "Connaught Place", 245],
    [60, 25, 80, "rgba(249, 115, 22, 0.4)", "Sarojini Nagar", 180],
    [45, 70, 120, "rgba(239, 68, 68, 0.5)", "IGI Airport", 280],
    [20, 80, 60, "rgba(34, 197, 94, 0.4)", "Garden Estate", 85],
];
for (const s of hotspots) {
    insertHotspot.run(...s);
}

// ── Eco Nodes (Map sidebar) ──
const insertNode = db.prepare(
    `INSERT INTO eco_nodes (node_id, distance, aqi) VALUES (?, ?, ?)`
);
const nodes = [
    ["ER_1023", "0.2 km", 142],
    ["ER_1024", "0.5 km", 156],
    ["ER_1025", "0.8 km", 138],
    ["ER_1026", "1.2 km", 145],
];
for (const n of nodes) {
    insertNode.run(...n);
}

// ── Capture Stats ──
db.prepare(
    `INSERT INTO capture_stats (co2_captured, co2_unit, fuel_produced, fuel_unit, active_vehicles, vehicle_unit)
   VALUES (?, ?, ?, ?, ?, ?)`
).run(12.4, "Tons", 8540, "Liters", 1250, "Units");

// ── Logistics Trucks ──
const insertTruck = db.prepare(
    `INSERT INTO logistics (truck_id, from_node, to_dest, status, eta) VALUES (?, ?, ?, ?, ?)`
);
const trucks = [
    ["TRK_5021", "ER_1023", "Plant-A", "In Transit", "15m"],
    ["TRK_5045", "ER_1089", "Warehouse", "Pickup Requested", "Now"],
    ["TRK_5082", "ER_1102", "Plant-B", "Processing", "2h"],
];
for (const t of trucks) {
    insertTruck.run(...t);
}

// ── Alerts ──
db.prepare(
    `INSERT INTO alerts (title, message, severity) VALUES (?, ?, ?)`
).run("System Alert", "Node ER_1102 cylinder fill at 98%. Auto-pickup triggered.", "warning");

console.log("✅ Database seeded successfully!");
