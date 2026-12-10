const serviceList = document.querySelector(".service-container");
const previousButton = document.querySelector('[data-direction="previous"]');
const nextButton = document.querySelector('[data-direction="next"]');
const seeAllButton = document.querySelector(".see-all");

function updateCarouselControls() {
    const maxScroll = serviceList.scrollWidth - serviceList.clientWidth;
    previousButton.disabled = serviceList.scrollLeft <= 1;
    nextButton.disabled = serviceList.scrollLeft >= maxScroll - 1;
}

function scrollCarousel(direction) {
    const firstCard = serviceList.querySelector(".service-card");
    const gap = parseFloat(getComputedStyle(serviceList).gap) || 0;
    const distance = firstCard.getBoundingClientRect().width + gap;

    serviceList.scrollBy({
        left: direction * distance,
        behavior: "smooth"
    });
}

previousButton.addEventListener("click", () => scrollCarousel(-1));
nextButton.addEventListener("click", () => scrollCarousel(1));
seeAllButton.addEventListener("click", () => {
    serviceList.scrollTo({
        left: serviceList.scrollWidth,
        behavior: "smooth"
    });
});
serviceList.addEventListener("scroll", updateCarouselControls, { passive: true });
window.addEventListener("resize", updateCarouselControls);
updateCarouselControls();

document.querySelectorAll(".book-btn").forEach(button => {
    button.addEventListener("click", () => {
        const selectedService = button.dataset.service;
        localStorage.setItem("selectedService", selectedService);
        alert(`You selected: ${selectedService}\nYour service selection has been saved!`);
    });
});
