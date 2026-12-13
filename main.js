// This file contains the contact form code.

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    // Stop the page from refreshing when the form is submitted.
    event.preventDefault();

    // Check that the visitor has filled in the required fields.
    if (contactForm.checkValidity()) {
      document.getElementById("form-feedback").textContent =
        "Thank you! The form is filled in correctly. This is only a demo, so the message is not sent.";

      contactForm.reset();
    } else {
      contactForm.reportValidity();
    }
  });
}
