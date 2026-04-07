export function isValidEmail(value) {
  const v = String(value || "").trim();
  if (!v) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!String(email || "").trim()) errors.email = "Email is required";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email";
  if (!password) errors.password = "Password is required";
  else if (String(password).length < 8) errors.password = "Use at least 8 characters";
  return errors;
}

export function validateSignup({ name, email, password, confirm, roleExtra }) {
  const errors = {};
  if (!String(name || "").trim()) errors.name = "Full name is required";
  if (!String(email || "").trim()) errors.email = "Email is required";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email";
  if (!password) errors.password = "Password is required";
  else if (String(password).length < 8) errors.password = "Use at least 8 characters";
  if (password !== confirm) errors.confirm = "Passwords do not match";
  if (roleExtra?.license && !String(roleExtra.license).trim()) {
    errors.license = "Medical license is required for doctors";
  }
  return errors;
}
