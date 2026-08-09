import jwt from "jsonwebtoken";

const unauthorized = (req, res) => {
    if (req.originalUrl.includes("/api/")) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    return res.redirect("/login");
};

const verifyToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return unauthorized(req, res);
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (err) {
        res.clearCookie("token");
        return unauthorized(req, res);
    }
};

export default verifyToken;
