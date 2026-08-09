import express from "express";

import verifyToken from "../middleware/verifyToken.js";
import authorize from "../middleware/auth.js";
import upload from "../middleware/upload.js";

import {
    listArtists,
    myAppointments,
    createAppointment,
    cancelAppointment
} from "../controllers/appointmentController.js";

const router = express.Router();

router.use(verifyToken, authorize("client"));

router.get("/artists", listArtists);

router.get("/", myAppointments);

router.post("/", upload.single("reference"), createAppointment);

router.patch("/:id/cancel", cancelAppointment);

export default router;
