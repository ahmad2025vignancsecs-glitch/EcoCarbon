import { Router } from "express";
import { getDb } from "../db/database.js";

const router = Router();

router.post("/", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        res.status(400).json({ error: "Name, email, and message are required." });
        return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        res.status(400).json({ error: "Please provide a valid email address." });
        return;
    }

    const db = getDb();
    db.prepare(
        `INSERT INTO contact_submissions (name, email, message) VALUES (?, ?, ?)`
    ).run(name, email, message);

    res.json({ success: true, message: "Thank you! We'll get back to you soon." });
});

router.get("/", (_req, res) => {
    const db = getDb();
    const submissions = db.prepare(
        "SELECT id, name, email, message, created_at FROM contact_submissions ORDER BY created_at DESC"
    ).all();
    res.json({ submissions });
});

export default router;
