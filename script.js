
// =====================================
// MTTA WEBSITE - JAVASCRIPT
// Mountain Tour & Travel Agency
// =====================================

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// AUTOMATIC COPYRIGHT YEAR
const year = document.getElementById("currentYear");

if (year) {
  year.textContent = new Date().getFullYear();
}

// WHATSAPP BOOKING ENQUIRY
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);

    const bookingRef =
      "MTTA-" + Date.now().toString().slice(-8);

    const customerName = data.get("name") || "";
    const mobile = data.get("mobile") || "";
    const destination = data.get("destination") || "";
    const travelDate = data.get("date") || "";
    const guests = data.get("guests") || "";
    const customerMessage = data.get("message") || "Not provided";

    const message = [
      "NEW TRAVEL ENQUIRY — MTTA",
      "--------------------------------",
      "Enquiry Reference: " + bookingRef,
      "Customer Name: " + customerName,
      "Mobile Number: " + mobile,
      "Destination: " + destination,
      "Travel Date: " + travelDate,
      "Number of Travellers: " + guests,
      "Additional Message: " + customerMessage,
      "--------------------------------",
      "Mountain Tour & Travel Agency",
      "Three Brothers, One Dream – One Journey"
    ].join("\n");

    const status = document.getElementById("formStatus");

    if (status) {
      status.textContent =
        "Your enquiry reference is " + bookingRef +
        ". Please send your enquiry through WhatsApp.";
    }

    const whatsappUrl =
      "https://wa.me/916002389420?text=" +
      encodeURIComponent(message);

    window.open(whatsappUrl, "_blank");
  });
}
