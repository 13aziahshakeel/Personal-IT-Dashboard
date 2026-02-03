const log = document.getElementById("log");
const result = document.getElementById("loginResult");

const loginCard = document.getElementById("loginCard");
const dashboardCard = document.getElementById("dashboardCard");
const logCard = document.getElementById("logCard");
const currentUser = document.getElementById("currentUser");

const users = {
  admin: "admin123",
  shakeeel: "password123"
};

let attempts = 5;
let loggedIn = false;

addLog("Dashboard loaded");

function addLog(message) {
  const item = document.createElement("li");
  item.textContent = `${new Date().toString()} - ${message}`;
  log.prepend(item);
}

function runCheck() {
  document.getElementById("lastCheck").textContent = new Date().toLocaleString();
  addLog("System check completed");
}

function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (attempts === 0) {
    result.textContent = "🔒 Account locked";
    result.style.color = "#f97316";
    addLog("Account locked");
    return;
  }

  if (users[user] && users[user] === pass) {
    loggedIn = true;
    attempts = 5;

    result.textContent = "✅ Login successful";
    result.style.color = "#22c55e";

    currentUser.textContent = user;
    loginCard.classList.add("hidden");
    dashboardCard.classList.remove("hidden");
    logCard.classList.remove("hidden");

    addLog(`User "${user}" logged in`);
  } else {
    attempts--;
    result.textContent =
      `❌ Invalid credentials (${attempts} attempts left)`;
    result.style.color = "#ef4444";
    addLog(`Failed login attempt for "${user || "unknown"}"`);
  }
}

function logout() {
  loggedIn = false;
  loginCard.classList.remove("hidden");
  dashboardCard.classList.add("hidden");
  logCard.classList.add("hidden");
  addLog("User logged out");
}