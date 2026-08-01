import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
    const token = req.cookies.token;

        if (!token) {
                return res.redirect("/");
                    }

                        try {
                                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                                        req.user = decoded;
                                                next();
                                                    } catch (err) {
                                                            res.clearCookie("token");
                                                                    return res.redirect("/");
                                                                        }
                                                                        };

                                                                        export default verifyToken;