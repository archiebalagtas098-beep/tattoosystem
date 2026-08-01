import express from "express";
import {
    loginPage,
        registerPage,
            register,
                login,
                    dashboard,
                        logout
                        } from "../controllers/authController.js";

                        import verifyToken from "../middleware/verifyToken.js";

                        const router = express.Router();

                        router.get("/", loginPage);

                        router.get("/register", registerPage);

                        router.post("/register", register);

                        router.post("/login", login);

                        router.get("/dashboard", verifyToken, dashboard);

                        router.get("/logout", logout);

                        export default router;