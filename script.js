// Automatically set the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Handle contact form submission
const contactForm = document.getElementById("contact-form");
const statusMsg = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    statusMsg.textContent = "Please fill out all fields.";
    return;
  }

  statusMsg.textContent = `Thanks, ${name}! Your message is ready (connect a form endpoint like Formspree to send live emails).`;
  contactForm.reset();
});
