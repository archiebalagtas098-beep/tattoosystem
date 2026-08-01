import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    fullname: {
            type: String,
                    required: true,
                            trim: true
                                },

                                    username: {
                                            type: String,
                                                    required: true,
                                                            unique: true,
                                                                    trim: true
                                                                        },

                                                                            email: {
                                                                                    type: String,
                                                                                            required: true,
                                                                                                    unique: true,
                                                                                                            lowercase: true,
                                                                                                                    trim: true
                                                                                                                        },

                                                                                                                            password: {
                                                                                                                                    type: String,
                                                                                                                                            required: true
                                                                                                                                                },

                                                                                                                                                    role: {
                                                                                                                                                            type: String,
                                                                                                                                                                    enum: ["admin", "artist", "customer"],
                                                                                                                                                                            default: "customer"
                                                                                                                                                                                },

                                                                                                                                                                                    phone: {
                                                                                                                                                                                            type: String,
                                                                                                                                                                                                    default: ""
                                                                                                                                                                                                        },

                                                                                                                                                                                                            status: {
                                                                                                                                                                                                                    type: String,
                                                                                                                                                                                                                            enum: ["active", "inactive"],
                                                                                                                                                                                                                                    default: "active"
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        },
                                                                                                                                                                                                                                        {
                                                                                                                                                                                                                                            timestamps: true
                                                                                                                                                                                                                                            });

                                                                                                                                                                                                                                            export default mongoose.model("User", userSchema);