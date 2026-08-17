import "./config.js";

const launchTimestamp = new Date(PLAYTEST_CONFIG.launchDate + "+00:00").getTime();

const $ = (id) => document.getElementById(id);

function pad(n) {
  return String(n).padStart(2, "0");
}

function renderCountdown() {
  if (!Number.isFinite(launchTimestamp)) {
    $("status").textContent = "Launch time is not configured.";
    return;
  }

  const remaining = launchTimestamp - Date.now();

  if (remaining <= 0) {
    $("days").textContent = "00";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";
    $("status").textContent = "THE FIRST PLAY TEST IS LIVE!";
    $("launchDate").textContent = new Date(launchTimestamp).toLocaleString("en-GH", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Africa/Accra"
    }) + " Ghana time";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  $("days").textContent = pad(days);
  $("hours").textContent = pad(hours);
  $("minutes").textContent = pad(minutes);
  $("seconds").textContent = pad(seconds);

  $("status").textContent = "COUNTING DOWN TO THE FIRST PLAY TEST";
  $("launchDate").textContent = new Date(launchTimestamp).toLocaleString("en-GH", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Accra"
  }) + " Ghana time";
}

renderCountdown();
setInterval(renderCountdown, 1000);
