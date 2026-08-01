import Design from "../models/Design.js";

export const designPage = async (req, res) => {

    const designs = await Design.find();

        res.render("design", {
                designs
                    });

                    };

                    export const addDesign = async (req, res) => {

                        try {

                                await Design.create({

                                            designName: req.body.designName,

                                                        category: req.body.category,

                                                                    description: req.body.description,

                                                                                image: req.file ? req.file.filename : "",

                                                                                            estimatedPrice: req.body.estimatedPrice,

                                                                                                        estimatedHours: req.body.estimatedHours

                                                                                                                });

                                                                                                                        res.redirect("/designs");

                                                                                                                            } catch (error) {

                                                                                                                                    console.log(error);

                                                                                                                                            res.status(500).send("Server Error");

                                                                                                                                                }

                                                                                                                                                };

                                                                                                                                                export const deleteDesign = async (req, res) => {

                                                                                                                                                    await Design.findByIdAndDelete(req.params.id);

                                                                                                                                                        res.redirect("/designs");

                                                                                                                                                        };