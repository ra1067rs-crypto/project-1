// Smooth scroll
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Theme toggle
const toggleBtn = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

toggleBtn.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

// Email validation
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const error = document.getElementById("emailError");

  if (!validateEmail(email)) {
    error.textContent = "Invalid email!";
    error.style.color = "red";
    return;
  } else {
    error.textContent = "";
  }

  const data = {
    name,
    email,
    message,
    time: new Date().toLocaleString()
  };

  let messages = JSON.parse(localStorage.getItem("messages")) || [];
  messages.push(data);
  localStorage.setItem("messages", JSON.stringify(messages));

  alert("Message saved!");
  this.reset();
});

// Admin login
function login() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("responsesBox").classList.remove("hidden");
    loadMessages();
  } else {
    document.getElementById("loginError").textContent = "Wrong credentials!";
  }
}

// Load messages
function loadMessages() {
  const container = document.getElementById("responses");
  container.innerHTML = "";

  const messages = JSON.parse(localStorage.getItem("messages")) || [];

  messages.forEach(msg => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <p><strong>${msg.name}</strong> (${msg.email})</p>
      <p>${msg.message}</p>
      <small>${msg.time}</small>
    `;

    container.appendChild(div);
  });
}