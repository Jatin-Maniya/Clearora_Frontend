export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value || "").trim());
}

export function validateRequired(value, label) {
  if (!String(value || "").trim()) {
    return `${label} is required.`;
  }
  return "";
}

export function validateMinText(value, min, label) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return `${label} is required.`;
  }
  if (trimmed.length < min) {
    return `${label} must be at least ${min} characters.`;
  }
  return "";
}

export function validateEmailField(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return "Email address is required.";
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return "";
}

export function validatePhoneField(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return "Phone number is required.";
  }
  if (trimmed.length < 10) {
    return "Please enter a valid phone number (at least 10 characters).";
  }
  return "";
}

export function scrollToFirstFieldError(container) {
  requestAnimationFrame(() => {
    const root = container || document;
    const el = root.querySelector('[data-field-error="true"]');
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}
