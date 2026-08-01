import express from "express";

import verifyToken from "../middleware/verifyToken.js";
import upload from "../middleware/upload.js";

import {

    designPage,

        addDesign,

            deleteDesign

            } from "../controllers/designController.js";

            const router = express.Router();

            router.get("/", verifyToken, designPage);

            router.post("/", verifyToken, upload.single("image"), addDesign);

            router.get("/delete/:id", verifyToken, deleteDesign);

            export default router;