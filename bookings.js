
// Retrieve all saved bookings
const bookings = JSON.parse(
    localStorage.getItem("carRepairBookings")
) || [];

const bookingsList = document.getElementById("bookingsList");

// Display message if there are no bookings
if (bookings.length === 0) {

    bookingsList.innerHTML = `
        <div class="empty-message">
            <h3>No Bookings Found</h3>
            <p>You have not booked any appointments yet.</p>
        </div>
    `;

} else {

    // Display every saved booking
    bookings.forEach(function(booking) {

        const card = document.createElement("div");
        card.className = "booking-card";

        const heading = document.createElement("h3");
        heading.textContent = "Booking: " + booking.bookingId;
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
                document.createTextNode(detail[1] || "Not provided")
            );

            card.appendChild(paragraph);
        });

        bookingsList.appendChild(card);
    });
}
