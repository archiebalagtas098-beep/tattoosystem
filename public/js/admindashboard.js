const statuses = document.body.dataset.statuses.split(",");
const appointmentsBody = document.getElementById("appointmentsBody");
const lastUpdated = document.getElementById("lastUpdated");

let artists = [];

const formatDate = (value) =>
    new Date(value).toLocaleDateString("en-PH", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });

const formatTime = (value) => {
    const [hours, minutes] = value.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-PH", {
        hour: "numeric",
        minute: "2-digit"
    });
};

const renderStats = (stats) => {
    Object.entries(stats).forEach(([key, value]) => {
        const element = document.getElementById(key);

        if (element) {
            element.textContent = value;
        }
    });
};

const artistOptions = (selectedId) =>
    '<option value="">Unassigned</option>' +
    artists
        .map(
            (artist) =>
                `<option value="${artist._id}" ${
                    artist._id === selectedId ? "selected" : ""
                }>${artist.fullname}</option>`
        )
        .join("");

const renderAppointments = (appointments) => {
    if (!appointments.length) {
        appointmentsBody.innerHTML =
            '<tr><td colspan="9" class="empty">No appointments booked yet.</td></tr>';
        return;
    }

    appointmentsBody.innerHTML = appointments
        .map(
            (appointment) => `
                <tr>
                    <td>${appointment.clientName}</td>
                    <td>${appointment.phone}</td>
                    <td>
                        <select class="artist-select" data-id="${appointment._id}">
                            ${artistOptions(appointment.artistId)}
                        </select>
                    </td>
                    <td>${formatDate(appointment.date)}</td>
                    <td>${formatTime(appointment.time)}</td>
                    <td>${appointment.tattooType}</td>
                    <td>
                        ${
                            appointment.referencePhoto
                                ? `<a href="${appointment.referencePhoto}" target="_blank">View</a>`
                                : "-"
                        }
                    </td>
                    <td>
                        <select class="status-select" data-id="${appointment._id}">
                            ${statuses
                                .map(
                                    (status) =>
                                        `<option value="${status}" ${
                                            status === appointment.status ? "selected" : ""
                                        }>${status}</option>`
                                )
                                .join("")}
                        </select>
                    </td>
                    <td>
                        <button type="button" class="delete-btn" data-id="${appointment._id}">Delete</button>
                    </td>
                </tr>
            `
        )
        .join("");
};

const loadArtists = async () => {
    const response = await fetch("/admin/api/artists");

    if (response.ok) {
        artists = await response.json();
    }
};

const loadDashboard = async () => {
    const response = await fetch("/admin/api/appointments");

    if (!response.ok) {
        return;
    }

    const { stats, appointments } = await response.json();

    renderStats(stats);
    renderAppointments(appointments);

    lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString("en-PH")}`;
};

appointmentsBody.addEventListener("change", async (event) => {
    const target = event.target;

    if (target.classList.contains("status-select")) {
        await fetch(`/admin/api/appointments/${target.dataset.id}/status`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: target.value })
        });

        loadDashboard();
    }

    if (target.classList.contains("artist-select")) {
        await fetch(`/admin/api/appointments/${target.dataset.id}/artist`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ artist: target.value })
        });

        loadDashboard();
    }
});

appointmentsBody.addEventListener("click", async (event) => {
    const button = event.target.closest(".delete-btn");

    if (!button || !confirm("Delete this appointment?")) {
        return;
    }

    await fetch(`/admin/api/appointments/${button.dataset.id}`, {
        method: "DELETE"
    });

    loadDashboard();
});

const start = async () => {
    await loadArtists();
    await loadDashboard();

    setInterval(loadDashboard, 10000);
};

start();
