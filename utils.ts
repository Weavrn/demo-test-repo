// Utility functions - needs TypeScript types added

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export function greet(name) {
  return `Hello, ${name}!`;
}

export function isEven(n) {
  return n % 2 === 0;
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
