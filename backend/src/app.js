import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import routes from "./routes/index.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const origins = (process.env.CLIENT_ORIGINS || "http://localhost:5173,http://localhost:5174").split(",").map(x => x.trim()).filter(Boolean);
const imageOrigins = (process.env.IMAGE_ORIGINS || "http://localhost:5000,https://images.unsplash.com").split(",").map(x => x.trim()).filter(Boolean);
const defaultDirectives = helmet.contentSecurityPolicy.getDefaultDirectives();
const directives = { ...defaultDirectives, "img-src": ["'self'", "data:", "blob:", ...imageOrigins] };

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" }, contentSecurityPolicy: { directives } }));
app.use(cors({ origin(origin, cb) { if (!origin || origins.includes(origin)) return cb(null, true); return cb(new Error("CORS origin not allowed")); }, credentials: true }));
app.use(express.json({ limit: "8mb" }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: true, legacyHeaders: false }));
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);
export default app;
