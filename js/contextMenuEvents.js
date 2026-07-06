// =============================================
// contextMenuEvents.js - مدیریت ایونت‌های منو
// =============================================

import { ContextMenuManager } from "./contextMenu.js";
import * as repository from "./state.js";
import * as controlers from "./controlers.js";

class ContextMenuEvents {
  constructor(menuInstance) {
    this.menu = menuInstance;
    this.menuElement =
      menuInstance?.menu || document.querySelector(".context-menu");
    this.actions = {};
    this.currentTarget = null;

    if (!this.menuElement) return;

    this.setupEventDelegation();
  }

  setupEventDelegation() {
    this.menuElement.addEventListener("click", this.handleMenuClick.bind(this));
    this.menuElement.addEventListener(
      "menuopen",
      this.handleMenuOpen.bind(this),
    );
    this.menuElement.addEventListener(
      "menuclose",
      this.handleMenuClose.bind(this),
    );
  }

  handleMenuClick(e) {
    const menuItem = e.target.closest("[data-action]");

    if (!menuItem) return;

    e.stopPropagation();

    const action = menuItem.dataset.action;
    const target = this.menu?.getTarget() || this.currentTarget;

    if (
      menuItem.classList.contains("disabled") ||
      menuItem.style.opacity === "0.4"
    ) {
      return;
    }

    this.executeAction(action, target, menuItem);

    if (this.menu) {
      this.menu.close();
    }
  }

  executeAction(action, target, menuItem) {
    const actions = {
      view: () => this.onView(target, menuItem),
      sort: () => this.onSort(target, menuItem),
      refresh: () => this.onRefresh(target, menuItem),
      new: () => this.onNew(target, menuItem),
      paste: () => this.onPaste(target, menuItem),
      properties: () => this.onProperties(target, menuItem),
    };

    if (actions[action]) {
      actions[action]();
    }

    this.menuElement.dispatchEvent(
      new CustomEvent("menuaction", {
        detail: { action, target, menuItem },
      }),
    );
  }

  handleMenuOpen(e) {
    const { target } = e.detail;
    this.currentTarget = target;
    this.updateMenuByTarget(target);
  }

  handleMenuClose() {
    // منو بسته شد
  }

  updateMenuByTarget(target) {
    if (!target) return;

    const type = target.dataset.type || target.dataset.context || "default";
    this.updateMenuItems(type, target);
  }

  updateMenuItems(type, target) {
    const menuItems = this.menuElement.querySelectorAll("[data-action]");

    const configs = {
      folder: {
        // enabled: ["view", "sort", "refresh", "new", "paste", "properties"],
        enabled: [ "paste"],
        disabled: ["view", "sort", "refresh", "new", "properties"],
      },
      file: {
        enabled: [],
        disabled: ["sort", "new", "paste","view", "refresh", "properties"],
      },
      image: {
        enabled: ["view", "refresh", "properties"],
        disabled: ["sort", "new", "paste"],
      },
      default: {
        enabled: ["view", "sort", "refresh", "new", "paste", "properties"],
        disabled: [],
      },
    };

    const config = configs[type] || configs.default;

    menuItems.forEach((item) => {
      const action = item.dataset.action;

      if (config.disabled.includes(action)) {
        item.classList.add("disabled");
        item.style.opacity = "0.4";
        item.style.cursor = "not-allowed";
        item.style.pointerEvents = "none";
      } else {
        item.classList.remove("disabled");
        item.style.opacity = "1";
        item.style.cursor = "pointer";
        item.style.pointerEvents = "auto";
      }
    });
  }

  // ===== اکشن‌ها (اینجا کدهای خودتون رو قرار بدید) =====

  onView(target, menuItem) {
    // کدهای View
  }

  onSort(target, menuItem) {
    // کدهای Sort
  }

  onRefresh(target, menuItem) {
    // کدهای Refresh
  }

  onNew(target, menuItem) {
    // کدهای New
  }

  onPaste(target, menuItem) {
    // کدهای Paste
    controlers.handlePaste(repository.getCurrentFolderId());
  }

  onProperties(target, menuItem) {
    // کدهای Properties
  }

  registerAction(actionName, callback) {
    this.actions[actionName] = callback;
  }

  destroy() {
    this.menuElement.removeEventListener("click", this.handleMenuClick);
    this.menuElement.removeEventListener("menuopen", this.handleMenuOpen);
    this.menuElement.removeEventListener("menuclose", this.handleMenuClose);
  }
}

// =============================================
// مقداردهی
// =============================================
let contextMenuEventsInstance = null;

document.addEventListener("DOMContentLoaded", function () {
  if (!window.contextMenuInstance) {
    window.contextMenuInstance = new ContextMenuManager({
      menuSelector: ".context-menu",
      triggerSelector: "[data-context], .context-trigger",
    });
  }

  contextMenuEventsInstance = new ContextMenuEvents(window.contextMenuInstance);
  window.contextMenuEvents = contextMenuEventsInstance;
});

export { ContextMenuEvents, contextMenuEventsInstance };
