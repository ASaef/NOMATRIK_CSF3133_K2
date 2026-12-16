/* ==========================================================================
   FutureTech Solutions — Interactive Client-Side Logic
   ========================================================================== */

   document.addEventListener("DOMContentLoaded", () => {
    const inquiryForm = document.getElementById("inquiryForm");
    const formAlertContainer = document.getElementById("formAlertContainer");
  
    if (!inquiryForm || !formAlertContainer) return;
  
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
  
      // Trigger Bootstrap 5 visual validation styles
      if (!inquiryForm.checkValidity()) {
        inquiryForm.classList.add("was-validated");
        return;
      }
  
      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("emailAddress").value.trim();
      const service = document.getElementById("serviceTopic").value;
  
      // Display a clear confirmation banner without leaving the page
      formAlertContainer.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
          <strong>Inquiry Received!</strong> Thank you, <strong>${escapeHtml(fullName)}</strong>.
          We have logged your request regarding <strong>${escapeHtml(service)}</strong> and will follow up at
          <strong>${escapeHtml(email)}</strong> within one business day.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
  
      inquiryForm.reset();
      inquiryForm.classList.remove("was-validated");
      formAlertContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
  
  /**
   * Prevents HTML injection when rendering user input back into the DOM.
   * @param {string} unsafeText
   * @returns {string}
   */
  function escapeHtml(unsafeText) {
    const div = document.createElement("div");
    div.textContent = unsafeText;
    return div.innerHTML;
  }