import "dotenv/config";
import app from "./app.js";
import db from "./config/db.js";

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error("Set JWT_SECRET to at least 32 characters");
const port = Number(process.env.PORT || 5000);
try { await db.query("SELECT 1"); console.log("MySQL connected"); app.listen(port, () => console.log(`API running at http://localhost:${port}`)); }
catch (error) { console.error("MySQL connection failed:", error.message); process.exit(1); }
