"use strict";

// ----- Live countdown timers for every event card -----
// Each card carries a data-deadline="YYYY-MM-DDTHH:MM:SS" attribute.

function updateCountdown(card) {
  const deadline = new Date(card.dataset.deadline).getTime();
  const now = Date.now();
  const diff = deadline - now;

  if (diff <= 0) {
    // Event has passed — show zeros and mark the card
    card.classList.add("event-past");
    card.querySelector(".countdown-label").textContent = "Event ended";
    card.querySelectorAll(".countdown-box strong").forEach(el => {
      el.textContent = "00";
    });
    const badge = card.querySelector(".event-badge");
    if (badge) {
      badge.textContent = "Past";
      badge.classList.add("event-badge-past");
    }
    const btn = card.querySelector(".event-register");
    if (btn) {
      btn.textContent = "View recap →";
      btn.style.pointerEvents = "none";
      btn.style.opacity = "0.5";
    }
    return false; // stop ticking
  }

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs  = Math.floor((diff % (1000 * 60)) / 1000);

  const pad = n => String(n).padStart(2, "0");

  card.querySelector(".c-days").textContent  = pad(days);
  card.querySelector(".c-hours").textContent = pad(hours);
  card.querySelector(".c-mins").textContent  = pad(mins);
  card.querySelector(".c-secs").textContent  = pad(secs);

  return true; // keep ticking
}

document.querySelectorAll(".event-card[data-deadline]").forEach(card => {
  // Run immediately so there is no blank flash on load
  const alive = updateCountdown(card);
  if (alive) {
    // Tick every second
    const id = setInterval(() => {
      const stillAlive = updateCountdown(card);
      if (!stillAlive) clearInterval(id);
    }, 1000);
  }
});
