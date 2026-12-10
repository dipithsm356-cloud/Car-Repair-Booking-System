
import { supabase } from "./supabaseClient.js";

const bookingsList = document.getElementById("bookingsList");

// Logout customer
const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", async function() {
    const { error } = await supabase.auth.signOut();

    if (error) {
        alert("Logout failed: " + error.message);
        return;
    }

    window.location.href = "auth.html";
});

// Display a message
function showMessage(title, description) {
    bookingsList.innerHTML = "";

    const message = document.createElement("div");
    message.className = "empty-message";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = description;

    message.appendChild(heading);
    message.appendChild(paragraph);
    bookingsList.appendChild(message);
}

// Load bookings belonging to the logged-in customer
async function loadBookings() {
    try {
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            window.location.href = "auth.html?next=bookings.html";
            return;
        }

        const { data: bookings, error } = await supabase
            .from("bookings")
            .select("*")
            .eq("customer_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        bookingsList.innerHTML = "";

        if (!bookings || bookings.length === 0) {
            showMessage(
                "No Bookings Found",
                "You have not booked any appointments yet."
            );
            return;
        }

        // Display each booking
        bookings.forEach(function(booking) {
            const card = document.createElement("div");
            card.className = "booking-card";

            const heading = document.createElement("h3");
            heading.textContent = "Booking: " + booking.booking_id;
            card.appendChild(heading);

            const details = [
                ["Customer Name", booking.name],
                ["Phone", booking.phone],
                ["Car Model", booking.car],
                ["Vehicle Number", booking.vehicle],
                ["Service", booking.service],
                ["Date", booking.date],
                ["Time", booking.time],
                ["Problem", booking.problem || "Not specified"]
            ];

            details.forEach(function(detail) {
                const paragraph = document.createElement("p");
                const label = document.createElement("strong");

                label.textContent = detail[0] + ": ";

                paragraph.appendChild(label);
                paragraph.appendChild(
                    document.createTextNode(
                        detail[1] || "Not provided"
                    )
                );

                card.appendChild(paragraph);
            });

            bookingsList.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading bookings:", error);

        showMessage(
            "Unable to Load Bookings",
            error.message
        );
    }
}

loadBookings();
