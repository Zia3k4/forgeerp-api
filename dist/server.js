import express from "express";
import cors from "cors";
const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());
app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "forgeerp-api", date: new Date().toISOString() });
});
const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
