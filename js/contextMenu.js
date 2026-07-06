// =============================================
// contextMenu.js - مدیریت منوی زمینه
// =============================================

class ContextMenuManager {
  constructor(options = {}) {
    this.config = {
      menuSelector: options.menuSelector || ".context-menu",
      triggerSelector:
        options.triggerSelector || "[data-context], .context-trigger",
      closeOnClick:
        options.closeOnClick !== undefined ? options.closeOnClick : true,
      closeOnScroll:
        options.closeOnScroll !== undefined ? options.closeOnScroll : true,
      closeOnResize:
        options.closeOnResize !== undefined ? options.closeOnResize : true,
      positionOffset: options.positionOffset || 10,
    };

    this.menu = null;
    this.isOpen = false;
    this.currentTarget = null;
    this.position = { x: 0, y: 0 };
    this.eventListeners = [];

    this.init();
  }

  init() {
    this.menu = document.querySelector(this.config.menuSelector);

    if (!this.menu) return;

    this.setupEventDelegation();
    this.setupWindowEvents();
    this.setupKeyboardEvents();
    this.setupMenuEvents();
  }

  setupEventDelegation() {
    const contextHandler = this.handleContextMenu.bind(this);
    document.addEventListener("contextmenu", contextHandler);
    this.eventListeners.push({
      type: "contextmenu",
      target: document,
      handler: contextHandler,
    });

    const clickHandler = this.handleDocumentClick.bind(this);
    document.addEventListener("click", clickHandler);
    this.eventListeners.push({
      type: "click",
      target: document,
      handler: clickHandler,
    });
  }

  setupWindowEvents() {
    if (this.config.closeOnScroll) {
      const scrollHandler = this.close.bind(this);
      window.addEventListener("scroll", scrollHandler, { passive: true });
      this.eventListeners.push({
        type: "scroll",
        target: window,
        handler: scrollHandler,
      });
    }

    if (this.config.closeOnResize) {
      const resizeHandler = this.close.bind(this);
      window.addEventListener("resize", resizeHandler, { passive: true });
      this.eventListeners.push({
        type: "resize",
        target: window,
        handler: resizeHandler,
      });
    }
  }

  setupKeyboardEvents() {
    const keyHandler = this.handleKeydown.bind(this);
    document.addEventListener("keydown", keyHandler);
    this.eventListeners.push({
      type: "keydown",
      target: document,
      handler: keyHandler,
    });
  }

  setupMenuEvents() {
    this.menu.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    this.menu.addEventListener("contextmenu", (e) => {
      e.stopPropagation();
    });
  }

  handleContextMenu(e) {
    const target = e.target.closest(this.config.triggerSelector);

    if (target) {
      e.preventDefault();

      if (this.isOpen) {
        this.close();
      }

      this.open(e.clientX, e.clientY, target);
    } else if (this.isOpen) {
      this.close();
    }
  }

  handleDocumentClick(e) {
    if (this.isOpen && this.menu && !this.menu.contains(e.target)) {
      this.close();
    }
  }

  handleKeydown(e) {
    if (e.key === "Escape" && this.isOpen) {
      this.close();
    }
  }

  open(x, y, target) {
    this.currentTarget = target;
    this.position = { x, y };

    this.menu.style.display = "block";
    this.menu.style.opacity = "0";

    this.positionMenu(x, y);

    requestAnimationFrame(() => {
      this.menu.style.opacity = "1";
    });

    this.isOpen = true;

    this.menu.dispatchEvent(
      new CustomEvent("menuopen", {
        detail: { target, x, y },
      }),
    );
  }

  positionMenu(x, y) {
    const menuRect = this.menu.getBoundingClientRect();
    const menuWidth = menuRect.width || 220;
    const menuHeight = menuRect.height || 300;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const offset = this.config.positionOffset;

    let left = Math.max(offset, Math.min(x, windowWidth - menuWidth - offset));
    let top = Math.max(offset, Math.min(y, windowHeight - menuHeight - offset));

    this.menu.style.left = left + "px";
    this.menu.style.top = top + "px";
  }

  close() {
    if (this.isOpen) {
      this.menu.style.display = "none";
      this.menu.style.opacity = "0";
      this.isOpen = false;
      this.currentTarget = null;

      this.menu.dispatchEvent(new CustomEvent("menuclose"));
    }
  }

  getTarget() {
    return this.currentTarget;
  }

  isMenuOpen() {
    return this.isOpen;
  }

  destroy() {
    this.eventListeners.forEach(({ type, target, handler }) => {
      target.removeEventListener(type, handler);
    });
    this.eventListeners = [];
    this.close();
  }

  updatePosition() {
    if (this.isOpen && this.position) {
      this.positionMenu(this.position.x, this.position.y);
    }
  }
}

// =============================================
// مقداردهی اولیه
// =============================================
let contextMenuInstance = null;

document.addEventListener("DOMContentLoaded", function () {
  contextMenuInstance = new ContextMenuManager({
    menuSelector: ".context-menu",
    triggerSelector: "[data-context], .context-trigger",
    closeOnClick: true,
    closeOnScroll: true,
    closeOnResize: true,
    positionOffset: 10,
  });
});

export { ContextMenuManager, contextMenuInstance };
