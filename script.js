
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Mobile Navigation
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

// Current Year
const year = document.getElementById("currentYear");
if (year) {
  year.textContent = new Date().getFullYear();
}

// WhatsApp Booking Enquiry
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);

    const bookingRef =
      "MTTA-" + Date.now().toString().slice(-8);

    const message = [
      "NEW TRAVEL ENQUIRY — MTTA",
      "Enquiry Reference: " + bookingRef,
      "Name: " + (data.get("name") || ""),
      "Mobile: " + (data.get("mobile") || ""),
      "Destination: " + (data.get("destination") || ""),
      "Travel Date: " + (data.get("date") || ""),
      "Travellers: " + (data.get("guests") || ""),
      "Message: " + (data.get("message") || "Not provided")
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
