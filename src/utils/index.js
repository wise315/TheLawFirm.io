export const sanitize = (str) => {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
    .trim();
};

export const validators = {
  name: (v) => v.trim().length >= 2 && v.trim().length <= 80,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone: (v) => v === "" || /^[\d\s\-\+\(\)]{7,20}$/.test(v.trim()),
  message: (v) => v.trim().length >= 10 && v.trim().length <= 2000,
};

export const cn = (...args) => args.filter(Boolean).join(" ");
