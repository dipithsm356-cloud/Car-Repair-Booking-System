
import { supabase } from "./supabaseClient.js";

// Get the booking form
const bookingForm = document.getElementById("bookingForm");

// Pre-select the service chosen on the services page
const savedService = localStorage.getItem("selectedService");
if (savedService) {
    document.getElementById("service").value = savedService;
}

// Set minimum booking date to today
const dateInput = document.getElementById("date");
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.setAttribute("min", localToday);

// Handle form submission
bookingForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const submitButton = bookingForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Saving Booking...";

    try {
        // Check the currently logged-in customer
        const { data: { user }, error: userError } =
            await supabase.auth.getUser();

        if (userError || !user) {
            alert("Please log in before booking.");
            window.location.href = "auth.html?next=booking.html";
            return;
        }

        // Get booking details
        const booking = {
            bookingId: "CRB-" + Date.now(),
            name: document.getElementById("name").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            email: document.getElementById("email").value.trim(),
            car: document.getElementById("car").value.trim(),
            vehicle: document.getElementById("vehicle").value.trim(),
            service: document.getElementById("service").value,
            date: document.getElementById("date").value,
            time: document.getElementById("time").value,
            problem: document.getElementById("problem").value.trim()
        };

        // Save booking in Supabase
        const { error } = await supabase
            .from("bookings")
            .insert({
                booking_id: booking.bookingId,
                customer_id: user.id,
                name: booking.name,
                phone: booking.phone,
                email: booking.email,
                car: booking.car,
                vehicle: booking.vehicle,
                service: booking.service,
                date: booking.date,
                time: booking.time,
                problem: booking.problem || null
            });

        if (error) {
            throw error;
        }

        // Keep a local copy for the existing confirmation page
        let bookings = JSON.parse(
            localStorage.getItem("carRepairBookings")
        ) || [];

        bookings.push(booking);

        localStorage.setItem(
            "carRepairBookings",
            JSON.stringify(bookings)
        );

        // Clear the chosen service now that it is booked
        localStorage.removeItem("selectedService");

        // Open confirmation page
        window.location.href =
            "confirmation.html?id=" +
            encodeURIComponent(booking.bookingId);

    } catch (error) {
        console.error("Booking error:", error);
        alert("Booking could not be saved: " + error.message);

        submitButton.disabled = false;
        submitButton.textContent = "Book Appointment";
    }
});

// Send customers to login before they fill in the form
const { data: { user } } = await supabase.auth.getUser();
if (!user) {
    window.location.href = "auth.html?next=booking.html";
}
