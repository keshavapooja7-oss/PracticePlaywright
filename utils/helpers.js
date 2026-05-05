// Reusable functions for generating random values
export function generateRandomFirstName() {
  return `Auto${Math.floor(Math.random() * 9000) + 1000}`;
}

export function generateRandomEmail() {
  return `auto${Date.now()}@example.com`;
}

export function generateRandomPhoneNumber() {
  return `9${Math.floor(100000000 + Math.random() * 900000000)}`;
}
