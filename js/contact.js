/* =========================
   CONTACT MODAL
========================= */

const contactModal = document.getElementById("contact-modal");
const contactClose = document.querySelector(".contact-close");
const contactLinks = document.querySelectorAll("[data-contact-open]");

if (contactModal && contactClose) {
  function openContact() {
    if (!contactModal.open) {
      contactModal.showModal();
    }

    document.body.classList.add("contact-open");
  }

  function closeContact() {
    contactModal.close();
  }

  // Open from navigation, category strip, or footer

  contactLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      openContact();
    });
  });

  // Close button

  contactClose.addEventListener("click", closeContact);

  // Close when clicking outside

  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) {
      closeContact();
    }
  });

  // Restore scrolling

  contactModal.addEventListener("close", () => {
    document.body.classList.remove("contact-open");
  });
}
