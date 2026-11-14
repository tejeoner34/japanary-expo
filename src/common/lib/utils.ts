/**
 * Joins class-name-like strings, filtering falsy values.
 * Kept for parity with the web version; React Native styles are
 * typically composed with arrays instead.
 */
export function cn(...inputs: (string | false | null | undefined)[]): string {
  return inputs.filter(Boolean).join(' ');
}