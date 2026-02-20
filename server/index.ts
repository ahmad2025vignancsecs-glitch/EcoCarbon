import express from "express";
import cors from "cors";
import dashboardRoutes from "./routes/dashboard.js";
import mapRoutes from "./routes/map.js";
import captureRoutes from "./routes/capture.js";
import contactRoutes from "./routes/contact.js";

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({ origin: ["http://localhost:5173", "http://localhost:5174"] }));
app.use(express.json());

// Routes
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/map", mapRoutes);
app.use("/api/capture", captureRoutes);
app.use("/api/contact", contactRoutes);

// Health check
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error("Server error:", err.message);
    res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
    console.log(`🚀 EcoCarbon API server running on http://localhost:${PORT}`);
});
