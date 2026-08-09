import mongoose from "mongoose";

export const APPOINTMENT_STATUSES = [
    "Pending",
    "Confirmed",
    "Completed",
    "Cancelled"
];

const appointmentSchema = new mongoose.Schema(
    {
        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        clientName: {
            type: String,
            required: true,
            trim: true
        },
        phone: {
            type: String,
            required: true,
            trim: true
        },
        artist: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },
        date: {
            type: Date,
            required: true
        },
        time: {
            type: String,
            required: true,
            trim: true
        },
        tattooType: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: "",
            trim: true
        },
        referencePhoto: {
            type: String,
            default: ""
        },
        status: {
            type: String,
            enum: APPOINTMENT_STATUSES,
            default: "Pending"
        }
    },
    { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
