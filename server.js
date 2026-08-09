import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

dotenv.config();

import connectDB from "./config/database.js";

import verifyToken from "./middleware/verifyToken.js";
import authorize from "./middleware/auth.js";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import appointmentRoutes from "./routes/appointments.js";
import designRoutes from "./routes/designs.js";
import inventoryRoutes from "./routes/inventory.js";

import { clientDashboard } from "./controllers/appointmentController.js";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = path.join(__dirname, "public", "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Client dashboard
app.get("/dashboard", verifyToken, authorize("client"), clientDashboard);

app.use("/admin", adminRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/designs", designRoutes);
app.use("/inventory", inventoryRoutes);
app.use("/", authRoutes);

app.use((req, res) => {
    res.status(404).send("Page not found");
});

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
