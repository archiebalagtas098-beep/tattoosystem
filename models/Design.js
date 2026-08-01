import mongoose from "mongoose";

const designSchema = new mongoose.Schema(
{
    designName: {
            type: String,
                    required: true,
                            trim: true
                                },

                                    category: {
                                            type: String,
                                                    required: true
                                                        },

                                                            description: {
                                                                    type: String,
                                                                            default: ""
                                                                                },

                                                                                    image: {
                                                                                            type: String,
                                                                                                    default: ""
                                                                                                        },

                                                                                                            estimatedPrice: {
                                                                                                                    type: Number,
                                                                                                                            required: true
                                                                                                                                },

                                                                                                                                    estimatedHours: {
                                                                                                                                            type: Number,
                                                                                                                                                    required: true
                                                                                                                                                        },

                                                                                                                                                            status: {
                                                                                                                                                                    type: String,
                                                                                                                                                                            enum: ["Available", "Unavailable"],
                                                                                                                                                                                    default: "Available"
                                                                                                                                                                                        }
                                                                                                                                                                                        },
                                                                                                                                                                                        {
                                                                                                                                                                                            timestamps: true
                                                                                                                                                                                            });

                                                                                                                                                                                            export default mongoose.model("Design", designSchema);