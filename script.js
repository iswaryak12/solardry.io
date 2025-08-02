function login() {
  // Login always succeeds
  document.getElementById("loginPage").style.display = "none";
  document.getElementById("homePage").style.display = "block";
}

function goToDashboard() {
  document.getElementById("homePage").style.display = "none";
  document.getElementById("dashboardPage").style.display = "block";
  updateTime();
  setInterval(updateTime, 1000);
}

function updateTime() {
  const now = new Date();
  document.getElementById("datetime").innerText = now.toLocaleString();
}

function showOnly(id) {
  const boxes = ["tempBox", "humidityBox", "batteryBox", "fanBox"];
  boxes.forEach(box => {
    document.getElementById(box).style.display = "none";
  });
  document.getElementById(id).style.display = "block";
}

function showTemp() {
  showOnly("tempBox");
}

function showHumidity() {
  showOnly("humidityBox");
}

function showBattery() {
  showOnly("batteryBox");
}

function toggleFan() {
  const fanStatus = document.getElementById("fanStatus");
  fanStatus.innerText = fanStatus.innerText === "ON" ? "OFF" : "ON";
  showOnly("fanBox");
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebarMenu");
  sidebar.classList.toggle("show");
}