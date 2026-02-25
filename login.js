import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

const firebaseConfig = {
  /* same config */
};
const app = initializeApp(firebaseConfig);
const auth = getAuth();

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = e.target.email.value.trim();
  const password = e.target.password.value;

  console.log("Login attempt:", { email, passwordLength: password.length });

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "admin.html";
  } catch (error) {
    alert("Login failed: " + error.message);
    console.error("Login error:", error.code, error.message);
  }
});
