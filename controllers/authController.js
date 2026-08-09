import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const dashboardPathFor = (role) =>
    role === "admin" ? "/admin/dashboard" : "/dashboard";

export const homePage = (req, res) => {
    res.render("home");
};

export const loginPage = (req, res) => {
    res.render("login", { error: null });
};

export const registerPage = (req, res) => {
    res.render("register", { error: null });
};

export const register = async (req, res) => {
    try {
        const { fullname, username, email, password } = req.body;

        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(400).render("register", {
                error: "Username or email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({
            fullname,
            username,
            email,
            password: hashedPassword,
            role: "client"
        });

        res.redirect("/login");
    } catch (error) {
        console.error(error);
        res.status(500).render("register", {
            error: "Server error. Please try again."
        });
    }
};

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).render("login", {
                error: "Invalid username or password."
            });
        }

        res.cookie("token", generateToken(user), {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        });

        res.redirect(dashboardPathFor(user.role));
    } catch (error) {
        console.error(error);
        res.status(500).render("login", {
            error: "Server error. Please try again."
        });
    }
};

export const logout = (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
};
