const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            if (req.originalUrl.includes("/api/")) {
                return res.status(403).json({ message: "Access denied" });
            }

            return res.status(403).send("Access Denied");
        }

        next();
    };
};

export default authorize;
