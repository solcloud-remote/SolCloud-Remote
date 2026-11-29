
const connectBtn = document.getElementById("connectBtn");
const disconnectBtn = document.getElementById("disconnectBtn");

const statusTitle = document.getElementById("statusTitle");
const screenTitle = document.getElementById("screenTitle");
const screenDesc = document.getElementById("screenDesc");
const sessionTime = document.getElementById("sessionTime");
const uptime = document.getElementById("uptime");
const notice = document.getElementById("notice");
const statusDot = document.getElementById("statusDot");

let connectedAt = null;
let timer = null;

function connectDemo() {
  connectedAt = Date.now();

  statusTitle.textContent = "Connected (Demo)";
  screenTitle.textContent = "Demo connection active";
  screenDesc.textContent =
    "This is a simulated session. No Android host is connected.";
  sessionTime.textContent = "DEMO-001";
  uptime.textContent = "00:00";
  notice.textContent =
    "Demo mode — no Android device or Roblox session is running.";

  connectBtn.disabled = true;
  disconnectBtn.disabled = false;
  statusDot.classList.add("connected");

  timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - connectedAt) / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    uptime.textContent =
      String(hours).padStart(2, "0") + ":" +
      String(minutes).padStart(2, "0") + ":" +
      String(remainingSeconds).padStart(2, "0");
  }, 1000);
}

function disconnectDemo() {
  clearInterval(timer);
  timer = null;
  connectedAt = null;

  statusTitle.textContent = "Not connected";
  screenTitle.textContent = "No Android host connected";
  screenDesc.textContent =
    "Connect a compatible host to enable live screen and touch control.";
  sessionTime.textContent = "—";
  uptime.textContent = "—";
  notice.textContent =
    "Demo mode only — no Android device or Roblox session is running.";

  connectBtn.disabled = false;
  disconnectBtn.disabled = true;
  statusDot.classList.remove("connected");
}

connectBtn.addEventListener("click", connectDemo);
disconnectBtn.addEventListener("click", disconnectDemo);

