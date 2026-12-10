
// Select a car
function bookCar(carName) {
    document.getElementById("car").value = carName;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Booking confirmation
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let car = document.getElementById("car").value;
    let date = document.getElementById("date").value;

    alert(
        "Booking Successful!\n\n" +
        "Name: " + name +
        "\nCar: " + car +
        "\nDate: " + date
    );

    document.getElementById("bookingForm").reset();
});
