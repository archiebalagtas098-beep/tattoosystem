import express from "express";

import verifyToken from "../middleware/verifyToken.js";

import {
    appointmentPage,
        createAppointment,
            deleteAppointment
            } from "../controllers/appointmentController.js";

            const router = express.Router();

            router.get("/", verifyToken, appointmentPage);

            router.post("/", verifyToken, createAppointment);

            router.get("/delete/:id", verifyToken, deleteAppointment);

            export default router;