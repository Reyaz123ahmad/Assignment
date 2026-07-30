// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password: min 8 chars and at least one number
export const isValidPassword = (password) => {
  return password.length >= 8 && /\d/.test(password);
};

// Validate WhatsApp number: exactly 10 digits
export const isValidWhatsApp = (number) => {
  return /^[0-9]{10}$/.test(number);
};

// Validate sale amount: > 0
export const isValidAmount = (amount) => {
  return typeof amount === 'number' && amount > 0;
};