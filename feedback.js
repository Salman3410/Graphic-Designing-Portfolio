// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
  orderBy,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyC4wtVNZvcYvXafQgzw0TQUvf4TLUsED8I",
  authDomain: "samfoliofeedback.firebaseapp.com",
  projectId: "samfoliofeedback",
  storageBucket: "samfoliofeedback.firebasestorage.app",
  messagingSenderId: "23834698431",
  appId: "1:23834698431:web:692b1a41d92cf90cbb1c0a",
  measurementId: "G-F49E19FR17",
};

// Init
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const feedbackContainer = document.getElementById("feedbacksContainer");

async function loadDisplayedFeedbacks() {
  try {
    const feedbackQuery = query(
      collection(db, "feedbacks"),
      where("display", "==", true),
      orderBy("timestamp", "desc")
    );

    const snapshot = await getDocs(feedbackQuery);
    feedbackContainer.innerHTML = "";

    if (snapshot.empty) {
      feedbackContainer.innerHTML = "<p>No feedbacks available.</p>";
      return;
    }

    snapshot.forEach((docSnap) => {
      const { name, message } = docSnap.data();

      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.innerHTML = `
        <p class="feedback-message">"${message}"</p>
        <p class="feedback-name">${name}</p>
      `;

      feedbackContainer.appendChild(slide);
    });

    new Swiper(".feedback-swiper", {
      effect: "fade",
      fadeEffect: { crossFade: true },
      slidesPerView: 1,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  } catch (err) {
    console.error("Firestore read failed:", err);

    if (err.message.includes("index")) {
      console.error(
        "⚠ Firestore index required. Open the link in the error and create it."
      );
    }
  }
}

loadDisplayedFeedbacks();
