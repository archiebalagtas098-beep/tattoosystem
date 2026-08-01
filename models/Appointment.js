import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
{
    customer: {
            type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                            required: true
                                },

                                    artist: {
                                            type: mongoose.Schema.Types.ObjectId,
                                                    ref: "User",
                                                            required: true
                                                                },

                                                                    tattooDesign: {
                                                                            type: String,
                                                                                    required: true,
                                                                                            trim: true
                                                                                                },

                                                                                                    placement: {
                                                                                                            type: String,
                                                                                                                    required: true
                                                                                                                        },

                                                                                                                            size: {
                                                                                                                                    type: String,
                                                                                                                                            enum: ["XS", "S", "M", "L", "XL"],
                                                                                                                                                    required: true
                                                                                                                                                        },

                                                                                                                                                            appointmentDate: {
                                                                                                                                                                    type: Date,
                                                                                                                                                                            required: true
                                                                                                                                                                                },

                                                                                                                                                                                    appointmentTime: {
                                                                                                                                                                                            type: String,
                                                                                                                                                                                                    required: true
                                                                                                                                                                                                        },

                                                                                                                                                                                                            notes: {
                                                                                                                                                                                                                    type: String,
                                                                                                                                                                                                                            default: ""
                                                                                                                                                                                                                                },

                                                                                                                                                                                                                                    status: {
                                                                                                                                                                                                                                            type: String,
                                                                                                                                                                                                                                                    enum: [
                                                                                                                                                                                                                                                                "Pending",
                                                                                                                                                                                                                                                                            "Approved",
                                                                                                                                                                                                                                                                                        "Completed",
                                                                                                                                                                                                                                                                                                    "Cancelled"
                                                                                                                                                                                                                                                                                                            ],
                                                                                                                                                                                                                                                                                                                    default: "Pending"
                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                        },
                                                                                                                                                                                                                                                                                                                        {
                                                                                                                                                                                                                                                                                                                            timestamps: true
                                                                                                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                                                                                                            export default mongoose.model("Appointment", appointmentSchema);