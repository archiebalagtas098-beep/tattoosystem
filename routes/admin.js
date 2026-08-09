import express from "express";

import verifyToken from "../middleware/verifyToken.js";
import authorize from "../middleware/auth.js";

import {
    adminDashboard,
    adminAppointments,
    updateAppointmentStatus,
    assignArtist,
    deleteAppointment
} from "../controllers/adminController.js";
import { listArtists } from "../controllers/appointmentController.js";

const router = express.Router();

router.use(verifyToken, authorize("admin"));

router.get("/dashboard", adminDashboard);

router.get("/api/appointments", adminAppointments);

router.get("/api/artists", listArtists);

router.patch("/api/appointments/:id/status", updateAppointmentStatus);

router.patch("/api/appointments/:id/artist", assignArtist);

router.delete("/api/appointments/:id", deleteAppointment);

export default router;
