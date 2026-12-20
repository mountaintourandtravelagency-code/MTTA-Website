
/* ============================================
   MOUNTAIN TOUR & TRAVEL AGENCY (MTTA)
   COMPLETE WEBSITE JAVASCRIPT
   ============================================ */


/* ============================================
   1. MOBILE NAVIGATION
   ============================================ */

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


/* ============================================
   2. AUTOMATIC COPYRIGHT YEAR
   ============================================ */

const year = document.getElementById("currentYear");

if (year) {
  year.textContent = new Date().getFullYear();
}


/* ============================================
   3. WHATSAPP BOOKING ENQUIRY
   ============================================ */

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


/* ============================================
   4. ASSAMESE HERITAGE DETAILS
   ============================================ */

const heritageData = {

  bihu: {
    category: "FESTIVAL",
    title: "Bihu – Festival of Assam",
    image: "bihu.jpg",
    intro: "Bihu is one of the most celebrated cultural traditions of Assam.",
    details: [
      ["History", "Bihu is deeply connected with Assam's agricultural seasons and community life."],
      ["Three Bihus", "Rongali Bihu welcomes spring and the Assamese New Year. Bhogali Bihu celebrates the harvest. Kongali Bihu is observed during a period of scarcity."],
      ["Dance and Music", "Bihu celebrations feature energetic dance, songs, dhol, pepa and traditional instruments."],
      ["Cultural Importance", "Bihu brings communities together and celebrates Assamese identity, joy and nature."]
    ]
  },

  gamosa: {
    category: "TRADITION",
    title: "Gamosa – Symbol of Respect",
    image: "gamosa.jpg",
    intro: "The Gamosa is an important symbol of Assamese identity, respect and hospitality.",
    details: [
      ["Design", "Traditionally woven in white cotton with distinctive red woven motifs and borders."],
      ["Uses", "It is offered as a gesture of respect and used during festivals, ceremonies and cultural occasions."],
      ["Weaving", "The Gamosa reflects the skill and creativity of Assamese handloom weavers."],
      ["Identity", "It represents the warmth, dignity and cultural heritage of Assam."]
    ]
  },

  japi: {
    category: "CRAFT",
    title: "Assamese Japi – Traditional Craft",
    image: "japi.jpg",
    intro: "The Japi is a traditional Assamese hat and a recognised symbol of the state's craftsmanship.",
    details: [
      ["Materials", "Traditional Japis are made using bamboo, cane and locally available leaves."],
      ["Craftsmanship", "Artisans create different designs using weaving and decorative techniques."],
      ["Types", "Different forms include Uka Japi and decorated Phulam Japi."],
      ["Culture", "The Japi is used in traditional settings, cultural displays and celebrations."]
    ]
  },

  silk: {
    category: "HANDLOOM",
    title: "Sualkuchi Silk – Pride of Assam",
    image: "sualkuchi-silk.jpg",
    intro: "Sualkuchi is renowned for its traditional silk weaving and handloom heritage.",
    details: [
      ["Weaving Heritage", "Sualkuchi has a long-standing tradition of silk weaving."],
      ["Silk Varieties", "Assam is celebrated for Muga, Paat and Eri silk."],
      ["Craftsmanship", "Skilled weavers transform silk yarn into traditional garments and textiles."],
      ["Cultural Importance", "Assamese silk is valued for its beauty, craftsmanship and cultural significance."]
    ]
  },

  majuli: {
    category: "CULTURE",
    title: "Majuli – Cultural River Island",
    image: "majuli.jpg",
    intro: "Majuli is an island in the Brahmaputra River, known for its distinctive cultural and natural heritage.",
    details: [
      ["Satras", "Majuli is an important centre of the Neo-Vaishnavite tradition associated with Srimanta Sankardeva."],
      ["Performing Arts", "Traditional activities include Bhaona, devotional music and Raas celebrations."],
      ["Crafts", "The island is known for mask-making, pottery and traditional artistic practices."],
      ["Travel Experience", "Visitors can explore river landscapes, villages, satras and local culture."]
    ]
  },

  sattriya: {
    category: "CLASSICAL ART",
    title: "Sattriya – Classical Dance of Assam",
    image: "sattriya.jpg",
    intro: "Sattriya is a classical dance tradition that developed in Assam's Vaishnavite monasteries.",
    details: [
      ["Origin", "Sattriya is associated with the saint and reformer Srimanta Sankardeva."],
      ["Tradition", "It developed through devotional performances in the satras."],
      ["Performance", "The dance combines expressive gestures, rhythmic movement, music and storytelling."],
      ["Importance", "Sattriya is recognised as one of India's classical dance forms and represents Assam's spiritual heritage."]
    ]
  }

};


/* ============================================
   5. OPEN HERITAGE POPUP
   ============================================ */

function openHeritage(key) {

  const item = heritageData[key];

  if (!item) return;

  const modal = document.getElementById("heritageModal");

  if (!modal) {
    alert("Heritage popup HTML has not been added yet.");
    return;
  }

  document.getElementById("heritageModalCategory").textContent =
    item.category;

  document.getElementById("heritageModalTitle").textContent =
    item.title;

  document.getElementById("heritageModalIntro").textContent =
    item.intro;

  const image = document.getElementById("heritageModalImage");

  if (image) {
    image.style.backgroundImage = `url("${item.image}")`;
  }

  document.getElementById("heritageModalDetails").innerHTML =
    item.details.map(detail =>
      `<h3>${detail[0]}</h3><p>${detail[1]}</p>`
    ).join("");

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");

}


/* ============================================
   6. CLOSE HERITAGE POPUP
   ============================================ */

function closeHeritage() {

  const modal = document.getElementById("heritageModal");

  if (!modal) return;

  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");

}

document.getElementById("heritageClose")
  ?.addEventListener("click", closeHeritage);

document.getElementById("heritageModal")
  ?.addEventListener("click", event => {

    if (event.target.id === "heritageModal") {
      closeHeritage();
    }

  });

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeHeritage();
  }

});


/* ============================================
   7. MTTA TWO VIDEO AUTOMATIC SLIDESHOW
   ============================================ */

const heroVideo = document.getElementById("heroVideo");

const heroVideos = [
  "assam-hero-logo-bright.mp4",
  "assam-hero.mp4"
];

let videoIndex = 0;

if (heroVideo) {

  // Start first video
  heroVideo.src = heroVideos[videoIndex];
  heroVideo.load();

  // Play next video when current video ends
  heroVideo.addEventListener("ended", () => {

    videoIndex = (videoIndex + 1) % heroVideos.length;

    heroVideo.src = heroVideos[videoIndex];

    heroVideo.load();

    heroVideo.play().catch(error => {

      console.log("MTTA video playback error:", error);

    });

  });

}


/* ============================================
   END OF MTTA WEBSITE JAVASCRIPT
   ============================================ */
