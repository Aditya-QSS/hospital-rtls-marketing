(function () {
  function showStatus(form, message) {
    const status = form.querySelector("[data-form-status]");

    if (status) {
      status.textContent = message;
    }
  }

  function validateForm(form) {
    if (form.checkValidity()) {
      return true;
    }

    form.reportValidity();
    return false;
  }

  function clearForm(form) {
    form.reset();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!validateForm(form)) {
      return;
    }

    showStatus(form, "Thank you. Your consultation request is ready for CRM or email integration.");
    clearForm(form);
  }

  function initContactForm() {
    const form = document.querySelector("[data-contact-form]");

    if (form) {
      form.addEventListener("submit", handleSubmit);
    }
  }

  window.IntraTraceContact = {
    init: initContactForm
  };
})();
