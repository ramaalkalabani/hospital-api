import express from "express";
import db from "./db.js";
import patientsRouter from "./routes/patients.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/patients", patientsRouter);
app.get("/", (req, res) => {
    res.send("Hospital API is running");
});
try {
    await db.query("SELECT 1");
    console.log("Connected to PostgreSQL");
} catch (err) {
    console.log("Database connection failed:", err.message);
}
app.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
});