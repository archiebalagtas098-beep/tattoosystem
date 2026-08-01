import express from "express";

import verifyToken from "../middleware/verifyToken.js";

import authorize from "../middleware/auth.js";

import { adminDashboard } from "../controllers/adminController.js";

const router = express.Router();

router.get(
    "/dashboard",
        verifyToken,
            authorize("admin"),
                adminDashboard
                );

                export default router;