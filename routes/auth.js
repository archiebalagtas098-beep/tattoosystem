import express from "express";

import {
    homePage,
    loginPage,
    registerPage,
    register,
    login,
    logout
} from "../controllers/authController.js";

const router = express.Router();

router.get("/", homePage);

router.get("/login", loginPage);

router.post("/login", login);

router.get("/register", registerPage);

router.post("/register", register);

router.get("/logout", logout);

export default router;
