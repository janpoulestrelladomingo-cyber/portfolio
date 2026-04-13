const tabs = document.querySelectorAll(".tab-link");
const sections = document.querySelectorAll("section");

tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab(tab.dataset.target);
  });
});

function switchTab(target) {
  sections.forEach((sec) => sec.classList.remove("active"));
  tabs.forEach((t) => t.classList.remove("active"));
  const section = document.getElementById(target);
  if (section) section.classList.add("active");
  const navTab = document.querySelector(`.tab-link[data-target='${target}']`);
  if (navTab) navTab.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showMessage() {
  const message = document.getElementById("fun-message");
  message.textContent =
    "I’m a 2nd Year BSIT student passionate about web development!";
  message.classList.add("show");
  setTimeout(() => message.classList.remove("show"), 4000);
}

const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  const feedback = document.getElementById("contact-feedback");

  if (!name || !email || !message) {
    feedback.textContent = "Please fill all fields.";
    feedback.style.color = "red";
  } else {
    feedback.textContent = "Message sent successfully!";
    feedback.style.color = "green";
    contactForm.reset();
  }
});

const loginForm = document.getElementById("login-form");
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value.trim();
  if (email && pass) alert("Login Successful! (Demo only)");
  else alert("Please enter both email and password.");
});

const registerForm = document.getElementById("register-form");
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const pass = document.getElementById("reg-password").value.trim();
  if (name && email && pass) alert("Registration Successful! (Demo only)");
  else alert("Please fill all fields.");
});

function handleCredentialResponse(response) {
  const idToken = response.credential;
  const payload = JSON.parse(atob(idToken.split(".")[1]));
  console.log("Google User Info:", payload);
  alert(`Hello ${payload.name}! You are logged in with Google.`);
  switchTab("home");
}

window.onload = function () {
  google.accounts.id.initialize({
    client_id:
      "461571970377-is2g89djrdqas1ijd2p9k0hqqe2rvg13.apps.googleusercontent.com",
    callback: handleCredentialResponse,
  });
  google.accounts.id.renderButton(document.querySelector(".g_id_signin"), {
    theme: "filled_blue",
    size: "large",
    text: "signin_with",
  });
  google.accounts.id.prompt();
};

window.addEventListener("DOMContentLoaded", () => {
  switchTab("home");
});

function toggleMenu() {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("show");
}

document.querySelectorAll(".tab-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navbar").classList.remove("show");
  });
});
