import Inventory from "../models/Inventory.js";

export const inventoryPage = async (req, res) => {

    const items = await Inventory.find();

        res.render("inventory", {
                items
                    });

                    };

                    export const addItem = async (req, res) => {

                        try {

                                await Inventory.create({

                                            itemName: req.body.itemName,

                                                        category: req.body.category,

                                                                    quantity: req.body.quantity,

                                                                                unit: req.body.unit,

                                                                                            supplier: req.body.supplier

                                                                                                    });

                                                                                                            res.redirect("/inventory");

                                                                                                                } catch (error) {

                                                                                                                        console.log(error);

                                                                                                                                res.status(500).send("Server Error");

                                                                                                                                    }

                                                                                                                                    };

                                                                                                                                    export const deleteItem = async (req, res) => {

                                                                                                                                        await Inventory.findByIdAndDelete(req.params.id);

                                                                                                                                            res.redirect("/inventory");

                                                                                                                                            };