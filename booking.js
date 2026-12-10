// Get the booking form
const bookingForm = document.getElementById("bookingForm");

// Set minimum booking date to today
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

// Handle form submission
bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get customer and vehicle details
    const booking = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        car: document.getElementById("car").value,
        vehicle: document.getElementById("vehicle").value,
        service: document.getElementById("service").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        problem: document.getElementById("problem").value
    };

    // Get existing bookings from LocalStorage
    let bookings = JSON.parse(
        localStorage.getItem("carRepairBookings")
    ) || [];

    // Add new booking
    bookings.push(booking);

    // Save bookings in LocalStorage
    localStorage.setItem(
        "carRepairBookings",
        JSON.stringify(bookings)
    );

    alert("Booking details saved successfully!");

    // Clear the form
    bookingForm.reset();

});