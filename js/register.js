"use strict";

// ----- Show / hide guest count field based on radio selection -----
const guestRadios   = document.querySelectorAll('input[name="bringingGuest"]');
const guestWrap     = document.getElementById("guests-count-wrap");

guestRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    if (guestWrap) {
      guestWrap.hidden = radio.value !== "yes";
      if (guestWrap.hidden) {
        const countInput = document.getElementById("guest-count");
        if (countInput) countInput.value = "";
      }
    }
  });
});


// ----- Live field validation helpers -----

function showError(inputEl, errorId, message) {
  inputEl.classList.add("input-error");
  inputEl.classList.remove("input-ok");
  const el = document.getElementById(errorId);
  if (el) el.textContent = message;
}

function clearError(inputEl, errorId) {
  inputEl.classList.remove("input-error");
  inputEl.classList.add("input-ok");
  const el = document.getElementById(errorId);
  if (el) el.textContent = "";
}

// Validate on blur so the user gets feedback as they leave each field
document.getElementById("full-name")?.addEventListener("blur", function () {
  if (!this.value.trim()) {
    showError(this, "err-name", "Please enter your full name.");
  } else {
    clearError(this, "err-name");
  }
});

document.getElementById("phone")?.addEventListener("blur", function () {
  const digits = this.value.replace(/\D/g, "");
  if (!digits) {
    showError(this, "err-phone", "Please enter your WhatsApp number.");
  } else if (digits.length < 10) {
    showError(this, "err-phone", "Please enter a valid phone number.");
  } else {
    clearError(this, "err-phone");
  }
});

document.getElementById("email")?.addEventListener("blur", function () {
  if (this.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value)) {
    showError(this, "err-email", "Please enter a valid email address.");
  } else {
    clearError(this, "err-email");
  }
});

document.getElementById("member-status")?.addEventListener("change", function () {
  if (!this.value) {
    showError(this, "err-member", "Please select an option.");
  } else {
    clearError(this, "err-member");
  }
});


// ----- Form submission -----

const form = document.getElementById("reg-form");

form?.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  // --- Validate name ---
  const nameEl = document.getElementById("full-name");
  if (!nameEl.value.trim()) {
    showError(nameEl, "err-name", "Please enter your full name.");
    valid = false;
  } else {
    clearError(nameEl, "err-name");
  }

  // --- Validate phone ---
  const phoneEl = document.getElementById("phone");
  const digits  = phoneEl.value.replace(/\D/g, "");
  if (!digits) {
    showError(phoneEl, "err-phone", "Please enter your WhatsApp number.");
    valid = false;
  } else if (digits.length < 10) {
    showError(phoneEl, "err-phone", "Please enter a valid phone number.");
    valid = false;
  } else {
    clearError(phoneEl, "err-phone");
  }

  // --- Validate email (optional but must be valid if filled) ---
  const emailEl = document.getElementById("email");
  if (emailEl.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
    showError(emailEl, "err-email", "Please enter a valid email address.");
    valid = false;
  } else {
    clearError(emailEl, "err-email");
  }

  // --- Validate member status ---
  const memberEl = document.getElementById("member-status");
  if (!memberEl.value) {
    showError(memberEl, "err-member", "Please select an option.");
    valid = false;
  } else {
    clearError(memberEl, "err-member");
  }

  // --- Validate guest radio ---
  const guestSelected = [...guestRadios].some(r => r.checked);
  const guestError    = document.getElementById("err-guest");
  if (!guestSelected) {
    if (guestError) guestError.textContent = "Please select yes or no.";
    valid = false;
  } else {
    if (guestError) guestError.textContent = "";
  }

  // --- Validate confirmation / dress code checkbox (if present) ---
  const dressEl    = document.getElementById("dresscode");
  const dressError = document.getElementById("err-dresscode");
  if (dressEl) {
    if (!dressEl.checked) {
      if (dressError) dressError.textContent = "Please check this box to confirm.";
      valid = false;
    } else {
      if (dressError) dressError.textContent = "";
    }
  }

  if (!valid) {
    // Scroll to the first error
    const firstError = form.querySelector(".input-error");
    if (firstError) firstError.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  // --- All valid: navigate to the success page ---
  // (data will be sent to the database here in future)
  const successUrl = form.dataset.successUrl || "/register/success";
  window.location.href = successUrl;
});
