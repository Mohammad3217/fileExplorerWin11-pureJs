export function translateErrors(key) {
  switch (key) {
    case "INVALID_ARGIUMENTS":
      return "پارامترهای ورودی نامعتبر هستند. لطفاً مقادیر را بررسی کنید.";

    case "EMPTY_FOLDERNAME":
      return "نام پوشه نمی‌تواند خالی باشد. لطفاً یک نام معتبر وارد کنید.";

    case "NOT_FOLDDER":
      return "آیتم مورد نظر یک پوشه نیست. لطفاً یک پوشه معتبر انتخاب کنید.";

    case "ALRADY_EXIST":
      return "یک آیتم با این نام در این مسیر وجود دارد. نمی توان موارد تکراری ایجاد کرد.";

    case "INVALID_ID":
      return "شناسه آیتم مورد نظر نامعتبر است.";

    case "INVALID_TARGET":
      return "هدف مورد نظر نامعتبر است. نمی‌توانید یک آیتم را به خودش منتقل کنید.";

    case "MAKE_LOOP":
      return "این عملیات باعث ایجاد حلقه در ساختار پوشه‌ها می‌شود. نمی‌توانید یک پوشه را به زیرمجموعه خودش منتقل کنید.";

    case "ACCESS_DENIE":
      return "دسترسی به این عملیات مجاز نمی‌باشد. شما نمی‌توانید پوشه ریشه را حذف کنید.";

    case "NON_ITEMS":
      return "هیچ موردی انتخاب نشده که کپی انجام شود.";

    default:
      return "خطای ناشناخته رخ داده است. لطفاً دوباره تلاش کنید.";
  }
}

export function sanitizeInput(input) {
  // Remove dangerous characters but keep Persian, English letters, numbers, and basic punctuation
  return input.replace(/[<>\\/'"]/g, "");
}
