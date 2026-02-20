import { Router } from "express";
import { getDb } from "../db/database.js";

const router = Router();

router.get("/hotspots", (req, res) => {
    const db = getDb();
    const search = (req.query.search as string || "").toLowerCase();

    let hotspots;
    if (search) {
        hotspots = db
            .prepare("SELECT x, y, size, color, label, aqi FROM hotspots WHERE LOWER(label) LIKE ?")
            .all(`%${search}%`);
    } else {
        hotspots = db.prepare("SELECT x, y, size, color, label, aqi FROM hotspots").all();
    }

    res.json({ hotspots });
});

router.get("/nodes", (_req, res) => {
    const db = getDb();
    const nodes = db.prepare("SELECT node_id as id, distance as dist, aqi FROM eco_nodes").all();
    res.json({ nodes });
});

export default router;
