// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  orderBy,
  where,
  doc,
  updateDoc,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { signOut } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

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
const auth = getAuth();

// Protect admin page: redirect to login if not authenticated & verify admin
onAuthStateChanged(auth, async (user) => {
  if (!user && window.location.pathname.includes("admin.html")) {
    window.location.href = "login.html";
  } else if (user && window.location.pathname.includes("admin.html")) {
    try {
      // Check if the user is listed in the admins collection
      const adminQuery = query(
        collection(db, "admins"),
        where("email", "==", user.email)
      );
      const adminSnapshot = await getDocs(adminQuery);

      if (adminSnapshot.empty) {
        alert("You are not authorized to access this page.");
        auth.signOut();
        window.location.href = "login.html";
      } else {
        loadFeedbacks(); // user is authorized admin
      }
    } catch (error) {
      console.error("Error checking admin status:", error);
      auth.signOut();
      window.location.href = "login.html";
    }
  }
});

// Admin login form (on login.html)
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "admin.html";
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  });
}

// Select table body
const feedbackTableBody = document.querySelector("#feedbackTable tbody");

// Deselect All button (Step 3)
const deselectAllBtn = document.getElementById("deselectAllBtn");
if (deselectAllBtn) {
  deselectAllBtn.addEventListener("click", async () => {
    try {
      const feedbackSnapshot = await getDocs(collection(db, "feedbacks"));
      const updates = feedbackSnapshot.docs.map((docSnap) =>
        updateDoc(doc(db, "feedbacks", docSnap.id), { display: false })
      );
      await Promise.all(updates);

      // Reload feedbacks to reflect changes
      loadFeedbacks();
    } catch (error) {
      alert("Error deselecting feedbacks: " + error.message);
    }
  });
}

// Function to load all feedbacks
async function loadFeedbacks() {
  try {
    const feedbackQuery = query(
      collection(db, "feedbacks"),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(feedbackQuery);

    feedbackTableBody.innerHTML = ""; // Clear table first

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${data.name}</td>
        <td>${data.message}</td>
        <td>${
          data.timestamp
            ? new Date(data.timestamp.seconds * 1000).toLocaleString()
            : ""
        }</td>
        <td>
          <button class="display-btn" data-id="${docSnap.id}">
            ${data.display ? "Deselect" : "Select to Display"}
          </button>
        </td>
      `;
      feedbackTableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
  }
}

// Handle click on "Select/Deselect" buttons (Step 4)
feedbackTableBody.addEventListener("click", async (e) => {
  if (e.target.classList.contains("display-btn")) {
    const feedbackId = e.target.getAttribute("data-id");
    const currentAction = e.target.textContent.trim();

    try {
      await updateDoc(doc(db, "feedbacks", feedbackId), {
        display: currentAction === "Select to Display" ? true : false,
      });

      // Toggle button text
      e.target.textContent =
        currentAction === "Select to Display"
          ? "Deselect"
          : "Select to Display";
    } catch (error) {
      alert("Error updating feedback: " + error.message);
    }
  }
});

// Logout functionality
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location.href = "login.html"; // Redirect back to login page
    } catch (error) {
      alert("Error logging out: " + error.message);
    }
  });
}
