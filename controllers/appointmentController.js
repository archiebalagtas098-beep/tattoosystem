import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

const serialize = (appointment) => ({
    _id: appointment._id,
    clientName: appointment.clientName,
    phone: appointment.phone,
    artist: appointment.artist ? appointment.artist.fullname : "Unassigned",
    artistId: appointment.artist ? appointment.artist._id : null,
    date: appointment.date,
    time: appointment.time,
    tattooType: appointment.tattooType,
    description: appointment.description,
    referencePhoto: appointment.referencePhoto,
    status: appointment.status,
    createdAt: appointment.createdAt
});

// Client dashboard page
export const clientDashboard = async (req, res) => {
    const user = await User.findById(req.user.id).select("fullname username");

    res.render("clientdashboard", {
        user
    });
};

// Artists available for booking
export const listArtists = async (req, res) => {
    const artists = await User.find({ role: "artist", status: "active" })
        .select("fullname")
        .sort({ fullname: 1 });

    res.json(
        artists.map((artist) => ({
            _id: artist._id,
            fullname: artist.fullname
        }))
    );
};

// Appointments of the logged in client
export const myAppointments = async (req, res) => {
    const appointments = await Appointment.find({ client: req.user.id })
        .populate("artist", "fullname")
        .sort({ date: 1, time: 1 });

    res.json(appointments.map(serialize));
};

// Save a new appointment
export const createAppointment = async (req, res) => {
    try {
        const { clientName, phone, artist, date, time, tattooType, description } =
            req.body;

        if (!clientName || !phone || !date || !time || !tattooType) {
            return res.status(400).json({
                message: "Please fill in all required fields."
            });
        }

        let artistId = null;

        if (artist) {
            const selectedArtist = await User.findOne({
                _id: artist,
                role: "artist"
            });

            if (!selectedArtist) {
                return res.status(400).json({ message: "Invalid tattoo artist." });
            }

            artistId = selectedArtist._id;
        }

        const appointment = await Appointment.create({
            client: req.user.id,
            clientName,
            phone,
            artist: artistId,
            date,
            time,
            tattooType,
            description: description || "",
            referencePhoto: req.file ? `/uploads/${req.file.filename}` : ""
        });

        await appointment.populate("artist", "fullname");

        res.status(201).json(serialize(appointment));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to save appointment." });
    }
};

// Client cancels his own appointment
export const cancelAppointment = async (req, res) => {
    const appointment = await Appointment.findOneAndUpdate(
        { _id: req.params.id, client: req.user.id },
        { status: "Cancelled" },
        { new: true }
    ).populate("artist", "fullname");

    if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
    }

    res.json(serialize(appointment));
};

export { serialize as serializeAppointment };
