// Modal Manager
const ModalManager = {
  overlay: null,
  modal: null,
  isOpen: false,
  resolve: null,

  init() {
    // Create overlay
    this.overlay = document.createElement("div");
    this.overlay.className = "modal-overlay";
    this.overlay.style.display = "none";

    // Create modal
    this.modal = document.createElement("div");
    this.modal.className = "modal-container";
    this.modal.style.direction = "rtl";
    this.modal.innerHTML = `
      <div class="modal-header">
        <h3 class="modal-title">Enter Title</h3>
        <button class="modal-close-btn" id="modalCloseBtn">✕</button>
      </div>
      <div class="modal-body">
        <label for="modalInput" class="modal-label">عنوان:</label>
        <input type="text" id="modalInput" class="modal-input" placeholder="اینجا عنوان مورد نطر را بنویسید..." autofocus />
        <div class="modal-error" id="modalError">عنوان نمیتواند خالی باشد!</div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="modalCancelBtn">بیخیال</button>
        <button class="btn btn-primary" id="modalConfirmBtn">تایید</button>
      </div>
    `;

    this.overlay.appendChild(this.modal);
    document.body.appendChild(this.overlay);

    // Bind events
    this.bindEvents();
  },

  bindEvents() {
    // Close on overlay click
    this.overlay.addEventListener("click", (e) => {
      if (e.target === this.overlay) {
        this.close(null);
      }
    });

    // Close button
    document.getElementById("modalCloseBtn").addEventListener("click", () => {
      this.close(null);
    });

    // Cancel button
    document.getElementById("modalCancelBtn").addEventListener("click", () => {
      this.close(null);
    });

    // Confirm button
    document.getElementById("modalConfirmBtn").addEventListener("click", () => {
      this.confirm();
    });

    // Enter key on input
    document.getElementById("modalInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        this.confirm();
      }
      if (e.key === "Escape") {
        this.close(null);
      }
    });

    // Input validation on typing
    document.getElementById("modalInput").addEventListener("input", (e) => {
      const errorEl = document.getElementById("modalError");
      if (e.target.value.trim()) {
        errorEl.style.display = "none";
      }
    });
  },

  confirm() {
    const input = document.getElementById("modalInput");
    const errorEl = document.getElementById("modalError");
    const value = input.value.trim();

    if (!value) {
      errorEl.style.display = "block";
      input.focus();
      input.style.borderColor = "#e74c3c";
      return;
    }

    input.style.borderColor = "#0052cc";
    this.close(value);
  },

  open(options = {}) {
    return new Promise((resolve) => {
      this.resolve = resolve;
      this.isOpen = true;

      // Set title
      const titleEl = this.modal.querySelector(".modal-title");
      titleEl.textContent = options.title || "عنوانی وارد کنید";

      // Set placeholder
      const input = document.getElementById("modalInput");
      input.placeholder =
        options.placeholder || "عنوان مورد نظر را اینجا وارد کنید";
      input.value = options.defaultValue || "";
      input.style.borderColor = "#dfe1e6";

      // Hide error
      document.getElementById("modalError").style.display = "none";

      // Show modal with animation
      this.overlay.style.display = "flex";
      this.modal.style.animation = "none";
      this.modal.offsetHeight; // Trigger reflow
      this.modal.style.animation = "modalSlideIn 0.3s ease forwards";

      // Focus input after animation
      setTimeout(() => {
        input.focus();
        if (options.defaultValue) {
          input.setSelectionRange(0, input.value.length);
        }
      }, 200);
    });
  },

  close(value) {
    if (!this.isOpen) return;

    this.isOpen = false;
    this.overlay.style.display = "none";

    if (this.resolve) {
      this.resolve(value);
      this.resolve = null;
    }
  },

  // Clean up
  destroy() {
    if (this.overlay && this.overlay.parentNode) {
      this.overlay.parentNode.removeChild(this.overlay);
    }
  },
};

// Initialize modal on page load
document.addEventListener("DOMContentLoaded", () => {
  ModalManager.init();
});

// New function to replace reciveTitle
export default async function showModal(options = {}) {
  const result = await ModalManager.open(options);
  return result;
}
