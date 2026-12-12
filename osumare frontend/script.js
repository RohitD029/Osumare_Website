// Keep the FAQ focused: only one answer stays open at a time.
const faqItems = document.querySelectorAll(".faq details");
faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMsg");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.className = "form-message";
  formMessage.textContent = "Sending your message?";
  const fields = Object.fromEntries(new FormData(contactForm));

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Please check your details and try again.");
    formMessage.className = "form-message ok";
    formMessage.textContent = result.message;
    contactForm.reset();
  } catch (error) {
    formMessage.className = "form-message error";
    formMessage.textContent = error.message === "Failed to fetch"
      ? "We couldn't send your message. Please try again in a moment."
      : error.message;
  }
});
