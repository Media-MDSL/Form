// ---------------------------------------------------------------
// STEP 1: deploy the roadshow code.gs as its OWN Web App (new Sheet, new deployment) and paste its URL here.
// It looks like: https://script.google.com/macros/s/XXXXXXXX/exec
// ---------------------------------------------------------------
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbytrV-Dx7tTl2GRAe9ySepSn3ef-PynY-ENxq-_13PPKuuCD8ITjx70rrqmebFoh64naQ/exec";

const NEXT_PAGE = "more.html";
const NAVY = "#0B3460";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const submitBtn = form.querySelector('button[type="submit"]');
  const idleLabel = submitBtn.textContent;

  // If the person can't attend, number attending is not needed
  const attendees = document.getElementById("attendees");
  form.querySelectorAll('input[name="attending"]').forEach((r) => {
    r.addEventListener("change", () => {
      const declined = form.querySelector('input[name="attending"]:checked').value === "No";
      attendees.disabled = declined;
      attendees.required = !declined;
    });
  });
  form.addEventListener("reset", () => {
    attendees.disabled = false;
    attendees.required = true;
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (SCRIPT_URL.includes("PASTE_YOUR")) {
      showError("The form is not connected yet. Add the Web App URL to SCRIPT_URL in index.js.");
      return;
    }

    setBusy(true);

    const params = new URLSearchParams();
    for (const [key, value] of new FormData(form).entries()) {
      params.append(key, String(value).trim());
    }
    if (attendees.disabled) params.set("attendees", "0");

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      const result = await response.text();

      if (result.toLowerCase().includes("success")) {
        Swal.fire({
          icon: "success",
          title: "RSVP confirmed",
          text: "Thank you. We have your RSVP. Redirecting...",
          showConfirmButton: false,
          timer: 2200,
          timerProgressBar: true,
        });
        setTimeout(() => { window.location.href = NEXT_PAGE; }, 2200);
      } else {
        setBusy(false);
        showError("Your RSVP was not saved: " + result + ". Please try again.");
      }
    } catch (error) {
      setBusy(false);
      showError("Could not send your RSVP. Check your connection and try again. (" + error.message + ")");
    }
  });

  function setBusy(busy) {
    submitBtn.disabled = busy;
    submitBtn.style.opacity = busy ? "0.6" : "";
    submitBtn.textContent = busy ? "Sending RSVP..." : idleLabel;
  }

  function showError(message) {
    if (window.Swal) {
      Swal.fire({ icon: "error", title: "RSVP not sent", text: message, confirmButtonColor: NAVY });
    } else {
      alert(message);
    }
  }
});
