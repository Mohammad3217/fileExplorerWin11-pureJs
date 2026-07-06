// =============================================
// contextMenuActions.js - اکشن‌های منو
// =============================================

export const MenuActions = {
  view: (target) => {
    // کدهای View
    return { success: true, action: "view", target };
  },

  sort: (target) => {
    // کدهای Sort
    return { success: true, action: "sort", target };
  },

  refresh: (target) => {
    // کدهای Refresh
    return { success: true, action: "refresh", target };
  },

  new: (target) => {
    // کدهای New
    return { success: true, action: "new", target };
  },

  paste: (target) => {
    // کدهای Paste
    return { success: true, action: "paste", target };
  },

  properties: (target) => {
    // کدهای Properties
    return { success: true, action: "properties", target };
  },
};
