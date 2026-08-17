// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a link

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

// =========================
// RESERVATION → WHATSAPP
// =========================

const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const date = document.getElementById("date").value;
  const guests = document.getElementById("guests").value;
  const message = document.getElementById("message").value;

  const restaurantPhone = "919876543210";

  const whatsappMessage =
    `Hello The Biryani House!%0A%0A` +
    `I would like to reserve a table.%0A%0A` +
    `Name: ${name}%0A` +
    `Phone: ${phone}%0A` +
    `Date: ${date}%0A` +
    `Guests: ${guests}%0A` +
    `Special Request: ${message || "None"}`;

  const whatsappURL = `https://wa.me/${restaurantPhone}?text=${whatsappMessage}`;

  window.open(whatsappURL, "_blank");
});
