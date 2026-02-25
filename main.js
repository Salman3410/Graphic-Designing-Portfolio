// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
  orderBy,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4wtVNZvcYvXafQgzw0TQUvf4TLUsED8I",
  authDomain: "samfoliofeedback.firebaseapp.com",
  projectId: "samfoliofeedback",
  storageBucket: "samfoliofeedback.firebasestorage.app",
  messagingSenderId: "23834698431",
  appId: "1:23834698431:web:692b1a41d92cf90cbb1c0a",
  measurementId: "G-F49E19FR17",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Typed.js for animated text
const typed = new Typed(".text", {
  strings: ["Graphic Designer", "Thumbnail Designer", "Poster Designer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// Navbar toggle
const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// Feedback modal
const modal = document.getElementById("feedbackModal");
const btn = document.getElementById("feedbackBtn");
const span = document.querySelector(".close");
const form = document.getElementById("feedbackForm");
const successMsg = document.querySelector(".success-msg");

// Open/close modal
btn.onclick = () => (modal.style.display = "block");
span.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target == modal) modal.style.display = "none";
};

// Email validation function
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Feedback form submission to Firebase with validation, reCAPTCHA, and success message
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const message = this.message.value.trim();

  // Require all fields
  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  // Validate email
  if (!isValidEmail(email)) {
    alert("Please enter a valid email.");
    return;
  }

  // Optional: message length limit (500 characters)
  if (message.length > 500) {
    alert("Message cannot exceed 500 characters.");
    return;
  }

  // --- reCAPTCHA verification ---
  const token = grecaptcha.getResponse();
  if (!token) {
    alert("Please verify you are not a robot.");
    return;
  }

  // Save feedback to Firestore
  try {
    await addDoc(collection(db, "feedbacks"), {
      name,
      email,
      message,
      display: false, // default false; admin decides later
      timestamp: serverTimestamp(),
    });

    // Show success message
    successMsg.style.display = "block";
    this.reset();
    grecaptcha.reset(); // reset reCAPTCHA

    setTimeout(() => {
      successMsg.style.display = "none";
      modal.style.display = "none";
    }, 2000);
  } catch (error) {
    alert("Error sending feedback: " + error.message);
  }
});

/* ===================== FEEDBACK DISPLAY SECTION ===================== */
const feedbackContainer = document.querySelector(".feedback-section"); // container on portfolio

async function loadDisplayedFeedbacks() {
  try {
    const q = query(
      collection(db, "feedbacks"),
      where("display", "==", true), // only admin-approved feedbacks
      orderBy("timestamp", "desc")
    );

    const snapshot = await getDocs(q);
    feedbackContainer.innerHTML = ""; // clear old entries

    snapshot.forEach((doc) => {
      const data = doc.data();
      const card = document.createElement("div");
      card.className = "feedback-card"; // style as grid or carousel
      card.innerHTML = `
        <p class="feedback-message">"${data.message}"</p>
        <p class="feedback-name">- ${data.name}</p>
      `;
      feedbackContainer.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
  }
}

// Load feedbacks on portfolio page
loadDisplayedFeedbacks();
