import express from "express";

import verifyToken from "../middleware/verifyToken.js";

import {
    inventoryPage,
        addItem,
            deleteItem
            } from "../controllers/inventoryController.js";

            const router = express.Router();

            router.get("/", verifyToken, inventoryPage);

            router.post("/", verifyToken, addItem);

            router.get("/delete/:id", verifyToken, deleteItem);

            export default router;