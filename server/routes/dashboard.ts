import { Router } from "express";
import { getDb } from "../db/database.js";

const router = Router();

router.get("/", (_req, res) => {
    const db = getDb();

    const chartData = db.prepare("SELECT time, aqi, nox, co2 FROM aqi_readings ORDER BY id").all();
    const gasStats = db.prepare("SELECT label, value, unit, change, color, icon FROM gas_stats").all();
    const captureHubs = db.prepare("SELECT name, city, status, fill FROM capture_hubs").all();

    // Current AQI = latest reading
    const latestReading = db.prepare("SELECT aqi FROM aqi_readings ORDER BY id DESC LIMIT 1").get() as any;

    res.json({
        currentAqi: {
            value: latestReading?.aqi ?? 0,
            status: getAqiStatus(latestReading?.aqi ?? 0),
            changeText: "12% higher than yesterday",
        },
        gasStats,
        chartData,
        captureHubs,
    });
});

function getAqiStatus(aqi: number): string {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Satisfactory";
    if (aqi <= 200) return "Moderate";
    if (aqi <= 300) return "Poor";
    return "Hazardous";
}

export default router;
