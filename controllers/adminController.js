import User from "../models/User.js";

export const adminDashboard = async (req, res) => {

    const totalUsers = await User.countDocuments();

        const totalArtists = await User.countDocuments({
                role: "artist"
                    });

                        const totalCustomers = await User.countDocuments({
                                role: "customer"
                                    });

                                        res.render("admin/dashboard", {
                                                totalUsers,
                                                        totalArtists,
                                                                totalCustomers
                                                                    });

                                                                    };