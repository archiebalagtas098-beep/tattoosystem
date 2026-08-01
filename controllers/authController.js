import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// Login Page
export const loginPage = (req, res) => {
    res.render("login");
    };

    // Register Page
    export const registerPage = (req, res) => {
        res.render("register");
        };

        // Register User
        export const register = async (req, res) => {
            try {
                    const { fullname, username, email, password } = req.body;

                            const existingUser = await User.findOne({
                                        $or: [{ email }, { username }]
                                                });

                                                        if (existingUser) {
                                                                    return res.send("Username or Email already exists.");
                                                                            }

                                                                                    const hashedPassword = await bcrypt.hash(password, 12);

                                                                                            await User.create({
                                                                                                        fullname,
                                                                                                                    username,
                                                                                                                                email,
                                                                                                                                            password: hashedPassword
                                                                                                                                                    });

                                                                                                                                                            res.redirect("/");
                                                                                                                                                                } catch (error) {
                                                                                                                                                                        console.log(error);
                                                                                                                                                                                res.status(500).send("Server Error");
                                                                                                                                                                                    }
                                                                                                                                                                                    };

                                                                                                                                                                                    // Login User
                                                                                                                                                                                    export const login = async (req, res) => {
                                                                                                                                                                                        try {
                                                                                                                                                                                                const { username, password } = req.body;

                                                                                                                                                                                                        const user = await User.findOne({ username });

                                                                                                                                                                                                                if (!user) {
                                                                                                                                                                                                                            return res.send("Invalid Username or Password");
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                            const isMatch = await bcrypt.compare(password, user.password);

                                                                                                                                                                                                                                                    if (!isMatch) {
                                                                                                                                                                                                                                                                return res.send("Invalid Username or Password");
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                const token = generateToken(user);

                                                                                                                                                                                                                                                                                        res.cookie("token", token, {
                                                                                                                                                                                                                                                                                                    httpOnly: true,
                                                                                                                                                                                                                                                                                                                maxAge: 24 * 60 * 60 * 1000
                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                res.redirect("/dashboard");
                                                                                                                                                                                                                                                                                                                                    } catch (error) {
                                                                                                                                                                                                                                                                                                                                            console.log(error);
                                                                                                                                                                                                                                                                                                                                                    res.status(500).send("Server Error");
                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                        };

                                                                                                                                                                                                                                                                                                                                                        // Dashboard
                                                                                                                                                                                                                                                                                                                                                        export const dashboard = (req, res) => {
                                                                                                                                                                                                                                                                                                                                                            res.render("dashboard", {
                                                                                                                                                                                                                                                                                                                                                                    user: req.user
                                                                                                                                                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                                                                                                                                                        };

                                                                                                                                                                                                                                                                                                                                                                        // Logout
                                                                                                                                                                                                                                                                                                                                                                        export const logout = (req, res) => {
                                                                                                                                                                                                                                                                                                                                                                            res.clearCookie("token");
                                                                                                                                                                                                                                                                                                                                                                                res.redirect("/");
                                                                                                                                                                                                                                                                                                                                                                                };