import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
import "./config/database.js";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Public folder
app.use(express.static(path.join(__dirname, "public")));

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Sample data (replace with database later)
let appointments = [];
let users = [
    { id: 1, username: "admin", password: "admin123", role: "admin" },
    { id: 2, username: "owner", password: "owner123", role: "owner" },
    { id: 3, username: "client", password: "client123", role: "client" }
];

// ==================== LANDING PAGE ====================
app.get("/", (req, res) => {
    res.render("index");
});

// ==================== AUTH ROUTES ====================
app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/register", (req, res) => {
    res.render("register");
});

app.get("/logout", (req, res) => {
    res.clearCookie('token');
    res.redirect("/");
});

// ==================== OWNER DASHBOARD ====================
app.get("/dashboard", (req, res) => {
    const recentAppointments = [
        { tattooDesign: "Dragon Tattoo", client: "John Doe", status: "Pending" },
        { tattooDesign: "Rose Tattoo", client: "Jane Smith", status: "Confirmed" },
        { tattooDesign: "Skull Tattoo", client: "Mike Johnson", status: "Completed" }
    ];

    res.render("dashboard", {
        user: {
            id: 1,
            username: "Owner",
            role: "owner"
        },
        totalAppointments: 10,
        pendingAppointments: 3,
        totalClients: 15,
        totalRevenue: 1000,
        recentAppointments: recentAppointments
    });
});

// ==================== CLIENT APPOINTMENTS ====================
app.get("/appointments", (req, res) => {
    res.render("appointment", {
        appointments: appointments.filter(a => a.client === "Client"),
        success: null,
        error: null
    });
});

app.post("/appointments", (req, res) => {
    const { artist, tattooDesign, placement, size, appointmentDate, appointmentTime, notes } = req.body;

    // Validate
    if (!artist || !tattooDesign || !placement || !appointmentDate || !appointmentTime) {
        return res.render("appointment", {
            appointments: appointments.filter(a => a.client === "Client"),
            error: "Please fill in all required fields!"
        });
    }

    // Create new appointment
    const newAppointment = {
        _id: Date.now(),
        tattooDesign,
        placement,
        size,
        appointmentDate,
        appointmentTime,
        notes: notes || "",
        client: "Client",
        artist: artist,
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    appointments.push(newAppointment);

    // Success message
    res.render("appointment", {
        appointments: appointments.filter(a => a.client === "Client"),
        success: `✅ Appointment booked successfully! Your appointment for ${tattooDesign} is pending.`,
        appointmentDetails: newAppointment
    });
});

// ==================== ADMIN ROUTES ====================
app.get("/admin", (req, res) => {
    res.render("admin", {
        appointments: appointments,
        totalAppointments: appointments.length,
        pendingAppointments: appointments.filter(a => a.status === "Pending").length,
        confirmedAppointments: appointments.filter(a => a.status === "Confirmed").length,
        completedAppointments: appointments.filter(a => a.status === "Completed").length
    });
});

app.get("/admin/appointments", (req, res) => {
    res.render("admin-appointments", {
        appointments: appointments
    });
});

app.post("/admin/appointments/update/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;

    const appointment = appointments.find(a => a._id === id);
    if (appointment) {
        appointment.status = status;
    }

    res.redirect("/admin/appointments");
});

app.get("/admin/appointments/delete/:id", (req, res) => {
    const id = parseInt(req.params.id);
    appointments = appointments.filter(a => a._id !== id);
    res.redirect("/admin/appointments");
});

// ==================== OWNER ROUTES ====================
app.get("/owner", (req, res) => {
    res.render("owner", {
        appointments: appointments,
        totalAppointments: appointments.length,
        totalClients: appointments.length
    });
});

app.get("/owner/reports", (req, res) => {
    const totalRevenue = appointments.length * 100;
    res.render("owner-reports", {
        appointments: appointments,
        totalRevenue: totalRevenue,
        totalAppointments: appointments.length
    });
});

// ==================== DESIGN ROUTES ====================
app.get("/designs", (req, res) => {
    const designs = [
        { name: "Dragon", style: "Japanese", price: 200, category: "Asian" },
        { name: "Rose", style: "Realistic", price: 150, category: "Floral" },
        { name: "Skull", style: "Gothic", price: 180, category: "Dark" }
    ];

    res.render("design", { designs });
});

// ==================== INVENTORY ROUTES ====================
app.get("/inventory", (req, res) => {
    const items = [
        { _id: 1, name: "Black Ink", category: "Ink", quantity: 15, price: 25, supplier: "Tattoo Supply Co." },
        { _id: 2, name: "Needles 12GA", category: "Needles", quantity: 3, price: 10, supplier: "Tattoo Supply Co." },
        { _id: 3, name: "Latex Gloves", category: "Gloves", quantity: 50, price: 5, supplier: "MediSupply" },
        { _id: 4, name: "Tattoo Machine", category: "Machines", quantity: 2, price: 150, supplier: "Tattoo Supply Co." }
    ];

    const totalItems = items.length;
    const lowStock = items.filter(item => item.quantity > 0 && item.quantity <= 5).length;
    const outOfStock = items.filter(item => item.quantity <= 0).length;
    const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);

    res.render("inventory", {
        items: items,
        totalItems: totalItems,
        lowStock: lowStock,
        outOfStock: outOfStock,
        totalValue: totalValue
    });
});

app.post("/inventory/add", (req, res) => {
    // Add item to database
    res.redirect("/inventory");
});

app.get("/inventory/edit/:id", (req, res) => {
    // Edit item
    res.redirect("/inventory");
});

app.get("/inventory/delete/:id", (req, res) => {
    // Delete item
    res.redirect("/inventory");
});

// ==================== AFTERCARE ROUTES ====================
// ==================== AFTERCARE ROUTES ====================
app.get("/aftercare", (req, res) => {
    res.render("aftercare", {
        aftercareRecords: [],
        success: null,
        error: null
    });
});

// ==================== ABOUT & OTHER PAGES ====================
app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/artists", (req, res) => {
    res.render("artists");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

// ==================== START SERVER ====================
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📋 Admin: http://localhost:${PORT}/admin`);
    console.log(`👔 Owner: http://localhost:${PORT}/owner`);
});