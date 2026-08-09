import Appointment, { APPOINTMENT_STATUSES } from "../models/Appointment.js";
import User from "../models/User.js";
import { serializeAppointment } from "./appointmentController.js";

const buildStats = async () => {
    const [total, pending, confirmed, completed, cancelled, clients, artists] =
        await Promise.all([
            Appointment.countDocuments(),
            Appointment.countDocuments({ status: "Pending" }),
            Appointment.countDocuments({ status: "Confirmed" }),
            Appointment.countDocuments({ status: "Completed" }),
            Appointment.countDocuments({ status: "Cancelled" }),
            User.countDocuments({ role: "client" }),
            User.countDocuments({ role: "artist" })
        ]);

    return {
        totalAppointments: total,
        pendingAppointments: pending,
        confirmedAppointments: confirmed,
        completedAppointments: completed,
        cancelledAppointments: cancelled,
        totalClients: clients,
        totalArtists: artists
    };
};

export const adminDashboard = async (req, res) => {
    const stats = await buildStats();

    res.render("admin/dashboard", {
        stats,
        statuses: APPOINTMENT_STATUSES
    });
};

// Live data for the admin dashboard
export const adminAppointments = async (req, res) => {
    const [appointments, stats] = await Promise.all([
        Appointment.find().populate("artist", "fullname").sort({ createdAt: -1 }),
        buildStats()
    ]);

    res.json({
        stats,
        appointments: appointments.map(serializeAppointment)
    });
};

export const updateAppointmentStatus = async (req, res) => {
    const { status } = req.body;

    if (!APPOINTMENT_STATUSES.includes(status)) {
        return res.status(400).json({ message: "Invalid status." });
    }

    const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
    ).populate("artist", "fullname");

    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
    }

    res.json(serializeAppointment(appointment));
};

export const assignArtist = async (req, res) => {
    const { artist } = req.body;

    const selectedArtist = artist
        ? await User.findOne({ _id: artist, role: "artist" })
        : null;

    if (artist && !selectedArtist) {
        return res.status(400).json({ message: "Invalid tattoo artist." });
    }

    const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { artist: selectedArtist ? selectedArtist._id : null },
        { new: true }
    ).populate("artist", "fullname");

    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
    }

    res.json(serializeAppointment(appointment));
};

export const deleteAppointment = async (req, res) => {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
    }

    res.json({ message: "Appointment deleted." });
};
