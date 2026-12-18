
// MTTA - Mountain Tour & Travel Agency

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("active");
      });
    });
  }

  // Footer Year
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Set minimum travel date
  const travelDate = document.querySelector('input[name="travel_date"]');
  if (travelDate) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    travelDate.min = localDate;
  }

  // Supabase Booking Form
  const bookingForm = document.querySelector("#bookingForm");

  if (bookingForm) {
    bookingForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const submitButton = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitButton ? submitButton.textContent : "Submit";

      const formData = new FormData(bookingForm);

      const booking = {
        customer_name: formData.get("customer_name")?.trim(),
        mobile: formData.get("mobile")?.trim(),
        email: formData.get("email")?.trim() || null,
        destination: formData.get("destination"),
        travel_date: formData.get("travel_date"),
        guests: Number(formData.get("guests"))
      };

      if (
        !booking.customer_name ||
        !booking.mobile ||
        !booking.destination ||
        !booking.travel_date ||
        !Number.isInteger(booking.guests) ||
        booking.guests < 1
      ) {
        alert("Please complete all required booking details.");
        return;
      }

      // Public Supabase project configuration
      const SUPABASE_URL = "https://mqdfkdgmoefcfcmncdhc.supabase.co";
      const SUPABASE_KEY = "sb_publishable_NcZ6EpGFV3DxB3MxobPBFA_eFN9IpUo";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";
      }

      try {
        const response = await fetch(
          `${SUPABASE_URL}/rest/v1/mtta_bookings`,
          {
            method: "POST",
            headers: {
              "apikey": SUPABASE_KEY,
              "Authorization": `Bearer ${SUPABASE_KEY}`,
              "Content-Type": "application/json",
              "Prefer": "return=minimal"
            },
            body: JSON.stringify(booking)
          }
        );

        if (!response.ok) {
          const error = await response.text();
          throw new Error(error || "Booking submission failed.");
        }

        alert("Thank you! Your booking request has been submitted successfully.");
        bookingForm.reset();

      } catch (error) {
        console.error("MTTA booking error:", error);
        alert(
          "Sorry, your booking could not be submitted. Please contact us on WhatsApp: +91 6002389420"
        );
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalText;
        }
      }
    });
  }
});
