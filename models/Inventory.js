import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema(
{
    itemName: {
            type: String,
                    required: true,
                            trim: true
                                },

                                    category: {
                                            type: String,
                                                    required: true
            },
           quantity: {
                                         type: Number,
                                                                            required: true,
                                                                                    default: 0
                                                                                        },

                                                                                            unit: {
                                                                                                    type: String,
                                                                               required: true
                                                                                                                },

                                                                                                                    supplier: {
                                                                                                                            type: String,
                                                                                                                                    default: ""
                                                                                                                                        },

                                                                                                                                            status: {
                                                                                                                                                    type: String,
                                                                                                                                                            enum: [
                                                                                                                                                                        "Available",
                                                                                                                                                                                    "Low Stock",
                                                                                                                                                                                                "Out of Stock"
                                                                                                                                                                                                        ],
                                                                                                                                                                                                                default: "Available"
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                    },
                                                                                                                                                                                                                    {
                                                                                                                                                                                                                        timestamps: true
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                        export default mongoose.model("Inventory", inventorySchema);
