
// Get booking ID from the URL
const params = new URLSearchParams(window.location.search);
const bookingId = params.get("id");

// Retrieve saved bookings
const bookings = JSON.parse(
    localStorage.getItem("carRepairBookings")
) || [];

// Find the current booking
const booking = bookings.find(
    item => item.bookingId === bookingId
);

// Display booking details
if (booking) {
    document.getElementById("bookingId").textContent = booking.bookingId;
    document.getElementById("name").textContent = booking.name;
    document.getElementById("phone").textContent = booking.phone;
    document.getElementById("email").textContent = booking.email;
    document.getElementById("car").textContent = booking.car;
    document.getElementById("vehicle").textContent = booking.vehicle;
    document.getElementById("service").textContent = booking.service;
    document.getElementById("date").textContent = booking.date;
    document.getElementById("time").textContent = booking.time;
    document.getElementById("problem").textContent =
        booking.problem || "Not specified";
} else {
    document.querySelector(".confirmation-container").innerHTML =
        "<h1>Booking Not Found</h1><p>Please make a booking first.</p><a href='booking.html'>Book Appointment</a>";
}
