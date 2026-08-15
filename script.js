/* ============ THE LAWRENCE AI — CONTACT FORM SCRIPT ============ */

document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  if (!form) return; // form only exists on the contact page

  const feedback = document.createElement("div");
  feedback.className = "form-feedback";
  form.insertBefore(feedback, form.firstElementChild);

  function showFeedback(type, message) {
    feedback.className = "form-feedback visible " + type;
    feedback.textContent = message;
    feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    feedback.className = "form-feedback"; // hide previous feedback

    const submitBtn = document.getElementById("submitBtn");
    const btnLabel = submitBtn.querySelector(".btn-label");
    const originalLabel = btnLabel.textContent;

    // Basic client-side validation (browser handles `required` fields too)
    const name = form.querySelector("[name='name']").value.trim();
    const email = form.querySelector("[name='email']").value.trim();
    const message = form.querySelector("[name='message']").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !emailRegex.test(email) || !message) {
      showFeedback("error", "Please fill in all required fields with a valid email address.");
      return;
    }

    // Indicate sending state
    submitBtn.disabled = true;
    btnLabel.textContent = "Sending...";

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        showFeedback(
          "success",
          "Thank you! Your message has been sent. Our team will get back to you within 24 hours."
        );
        form.reset();
      } else {
        const data = await response.json().catch(() => ({}));
        showFeedback(
          "error",
          data.error ||
            "Something went wrong sending your message. Please try again or email us directly."
        );
      }
    } catch (error) {
      showFeedback(
        "error",
        "Network error. Please check your connection and try again, or email us directly."
      );
    } finally {
      submitBtn.disabled = false;
      btnLabel.textContent = originalLabel;
    }
  });
});
