import { Router } from "express";
import { getDb } from "../db/database.js";

const router = Router();

router.get("/stats", (_req, res) => {
    const db = getDb();
    const stats = db.prepare(
        `SELECT co2_captured, co2_unit, fuel_produced, fuel_unit, active_vehicles, vehicle_unit
     FROM capture_stats LIMIT 1`
    ).get() as any;

    res.json({
        co2Captured: { value: stats?.co2_captured ?? 0, unit: stats?.co2_unit ?? "Tons" },
        fuelProduced: { value: stats?.fuel_produced ?? 0, unit: stats?.fuel_unit ?? "Liters" },
        activeVehicles: { value: stats?.active_vehicles ?? 0, unit: stats?.vehicle_unit ?? "Units" },
    });
});

router.get("/logistics", (_req, res) => {
    const db = getDb();

    const trucks = db.prepare(
        "SELECT truck_id as id, from_node as 'from', to_dest as 'to', status, eta FROM logistics"
    ).all();

    const alerts = db.prepare(
        "SELECT title, message, severity FROM alerts ORDER BY created_at DESC"
    ).all();

    res.json({ trucks, alerts });
});

export default router;
