/**
 * ==========================================================================
 * D. Kalviin Joshua - Web Portfolio JavaScript Interactions
 * For: Beginner Web Development Assignment
 * Fully commented for VS Code workspace beginners.
 * ==========================================================================
 */

// Wait for the browser to fully parse the HTML document before running our script
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. CONFIGURATION & CONSTANTS
  // The email address that will be copied to the user's clipboard
  const EMAIL_ADDRESS = "kalviinjoshua747@gmail.com";

  // 2. DOM ELEMENT SELECTIONS
  // Selecting the copy buttons from the DOM (Document Object Model)
  const copyCardBtn = document.getElementById("copy-email-btn");
  const copyHeaderBtn = document.getElementById("copy-email-top");
  
  // Selecting the Toast notification container
  const copyToast = document.getElementById("copy-toast");

  // Keep a reference to the active timer, so we can clear/reset it if double-clicked
  let toastTimer = null;

  // 3. CORE FUNCTIONS

  /**
   * Copies the email address to the system clipboard and triggers user feedback.
   * @param {HTMLButtonElement} triggerBtn - The button that was clicked to trigger this action.
   */
  async function copyEmailToClipboard(triggerBtn) {
    try {
      // Use the modern asynchronous Clipboard API to write text to clipboard
      await navigator.clipboard.writeText(EMAIL_ADDRESS);

      // Trigger the visually appealing slide-up toast notification
      showFeedbackToast();

      // Trigger button-specific visual feedback (changes text & color temporarily)
      showButtonFeedback(triggerBtn);

    } catch (error) {
      // Graceful fallback if clipboard permissions are denied or browser is unsupported
      console.error("Could not copy email address automatically: ", error);
      alert(`My email is: ${EMAIL_ADDRESS}\n(Please copy it manually)`);
    }
  }

  /**
   * Displays the animated success Toast alert at the bottom of the screen.
   */
  function showFeedbackToast() {
    // If a toast is currently visible, cancel its hide-timer first so it stays open
    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    // Add the "show" class which transitions opacity to 1 and slides it up (controlled in style.css)
    copyToast.classList.add("show");

    // Automatically hide the toast alert after 3 seconds (3000 milliseconds)
    toastTimer = setTimeout(() => {
      copyToast.classList.remove("show");
      toastTimer = null;
    }, 3000);
  }

  /**
   * Temporarily updates the clicked button's styling and text to indicate success.
   * @param {HTMLButtonElement} btn - The button that was clicked.
   */
  function showButtonFeedback(btn) {
    if (!btn) return;

    // Check if the button is the main card button (which has nested SVG icons)
    if (btn.id === "copy-email-btn") {
      const btnTextElement = btn.querySelector(".btn-text");
      const btnIconElement = btn.querySelector(".btn-icon");

      // Save the original text and SVG icon contents so we can restore them later
      const originalText = btnTextElement ? btnTextElement.textContent : "Copy Email";
      const originalIcon = btnIconElement ? btnIconElement.innerHTML : "";

      // Update button content to show a green Success Checkmark and "Copied!" text
      if (btnTextElement) btnTextElement.textContent = "Copied!";
      if (btnIconElement) {
        // Simple inline SVG checkmark icon
        btnIconElement.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
      }

      // Add a special success class from our CSS to change the button color to emerald green
      btn.classList.add("success-copied");

      // Restore the button's original label, icon, and colors after 2 seconds
      setTimeout(() => {
        if (btnTextElement) btnTextElement.textContent = originalText;
        if (btnIconElement) btnIconElement.innerHTML = originalIcon;
        btn.classList.remove("success-copied");
      }, 2000);

    } else {
      // Fallback feedback for simple header copy button
      const originalText = btn.textContent;
      btn.textContent = "Copied!";
      
      setTimeout(() => {
        btn.textContent = originalText;
      }, 2000);
    }
  }

  // 4. EVENT LISTENERS
  // Bind the copy functionality to the click event of both buttons
  if (copyCardBtn) {
    copyCardBtn.addEventListener("click", () => {
      copyEmailToClipboard(copyCardBtn);
    });
  }

  // Bind the interactive email detail block to also trigger the copy action
  const emailDetailTrigger = document.getElementById("email-detail-trigger");
  if (emailDetailTrigger) {
    emailDetailTrigger.addEventListener("click", () => {
      // Directs the feedback to the main copy button for consistent visual feedback
      copyEmailToClipboard(copyCardBtn);
    });
  }

  if (copyHeaderBtn) {
    copyHeaderBtn.addEventListener("click", () => {
      copyEmailToClipboard(copyHeaderBtn);
    });
  }

});
/* ===========================================
   PROFILE IMAGE MODAL
=========================================== */

const profilePhoto = document.getElementById("profilePhoto");
const imageModal = document.getElementById("imageModal");
const closeImage = document.querySelector(".close-image");

// Open Modal
profilePhoto.addEventListener("click", () => {

    imageModal.style.display = "flex";

    // Small delay so the fade animation works
    setTimeout(() => {
        imageModal.classList.add("show");
    }, 10);

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

});

// Close Modal Function
function closeModal(){

    imageModal.classList.remove("show");

    document.body.style.overflow = "";

    setTimeout(() => {
        imageModal.style.display = "none";
    }, 250);

}

// Close when clicking X
closeImage.addEventListener("click", closeModal);

// Close when clicking outside the image
imageModal.addEventListener("click", (e) => {

    if(e.target === imageModal){
        closeModal();
    }

});

// Close on Escape key
document.addEventListener("keydown", (e) => {

    if(e.key === "Escape"){
        closeModal();
    }

});