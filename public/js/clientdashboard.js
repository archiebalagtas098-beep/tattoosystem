const modal = document.getElementById("appointmentModal");
const form = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");
const appointmentsBody = document.getElementById("appointmentsBody");
const artistSelect = document.getElementById("artist");

const openModal = () => {
    formMessage.textContent = "";
    modal.style.display = "flex";
};

const closeModal = () => {
    modal.style.display = "none";
};

document.getElementById("openModalBtn").addEventListener("click", openModal);
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelModalBtn").addEventListener("click", closeModal);

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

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

const renderAppointments = (appointments) => {
    if (!appointments.length) {
        appointmentsBody.innerHTML =
            '<tr><td colspan="6" class="empty">No appointments yet. Book your first tattoo appointment!</td></tr>';
        return;
    }

    appointmentsBody.innerHTML = appointments
        .map(
            (appointment) => `
                <tr>
                    <td>${appointment.artist}</td>
                    <td>${formatDate(appointment.date)}</td>
                    <td>${formatTime(appointment.time)}</td>
                    <td>${appointment.tattooType}</td>
                    <td><span class="status status-${appointment.status.toLowerCase()}">${appointment.status}</span></td>
                    <td>
                        ${
                            ["Pending", "Confirmed"].includes(appointment.status)
                                ? `<button type="button" class="cancel-appointment" data-id="${appointment._id}">Cancel</button>`
                                : "-"
                        }
                    </td>
                </tr>
            `
        )
        .join("");
};

const loadAppointments = async () => {
    const response = await fetch("/api/appointments");

    if (!response.ok) {
        appointmentsBody.innerHTML =
            '<tr><td colspan="6" class="empty">Unable to load appointments.</td></tr>';
        return;
    }

    renderAppointments(await response.json());
};

const loadArtists = async () => {
    const response = await fetch("/api/appointments/artists");

    if (!response.ok) {
        return;
    }

    const artists = await response.json();

    artistSelect.innerHTML = artists.length
        ? '<option value="">Any available artist</option>' +
          artists
              .map((artist) => `<option value="${artist._id}">${artist.fullname}</option>`)
              .join("")
        : '<option value="">No artist available yet</option>';
};

appointmentsBody.addEventListener("click", async (event) => {
    const button = event.target.closest(".cancel-appointment");

    if (!button) {
        return;
    }

    if (!confirm("Cancel this appointment?")) {
        return;
    }

    await fetch(`/api/appointments/${button.dataset.id}/cancel`, {
        method: "PATCH"
    });

    loadAppointments();
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    formMessage.textContent = "Saving...";
    formMessage.className = "form-message";

    const response = await fetch("/api/appointments", {
        method: "POST",
        body: new FormData(form)
    });

    const data = await response.json();

    if (!response.ok) {
        formMessage.textContent = data.message || "Failed to book appointment.";
        formMessage.className = "form-message error";
        return;
    }

    form.reset();
    closeModal();
    loadAppointments();
});

loadArtists();
loadAppointments();
