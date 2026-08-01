import Appointment from "../models/Appointment.js";

export const appointmentPage = async (req, res) => {

    const appointments = await Appointment.find()
            .populate("customer")
                    .populate("artist");

                        res.render("appointment", {
                                appointments
                                    });

                                    };

                                    export const createAppointment = async (req, res) => {

                                        try {

                                                await Appointment.create({

                                                            customer: req.user.id,

                                                                        artist: req.body.artist,

                                                                                    tattooDesign: req.body.tattooDesign,

                                                                                                placement: req.body.placement,

                                                                                                            size: req.body.size,

                                                                                                                        appointmentDate: req.body.appointmentDate,

                                                                                                                                    appointmentTime: req.body.appointmentTime,

                                                                                                                                                notes: req.body.notes

                                                                                                                                                        });

                                                                                                                                                                res.redirect("/appointments");

                                                                                                                                                                    } catch (error) {

                                                                                                                                                                            console.log(error);

                                                                                                                                                                                    res.status(500).send("Server Error");

                                                                                                                                                                                        }

                                                                                                                                                                                        };

                                                                                                                                                                                        export const deleteAppointment = async (req, res) => {

                                                                                                                                                                                            await Appointment.findByIdAndDelete(req.params.id);

                                                                                                                                                                                                res.redirect("/appointments");

                                                                                                                                                                                                };