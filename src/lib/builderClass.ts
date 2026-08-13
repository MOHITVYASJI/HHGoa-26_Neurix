import { BUILDER_CLASSES } from './constants';

/**
 * Generate a builder class title deterministically from name + stack.
 * Uses a simple hash to select from the predefined list.
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

export function generateBuilderClass(name: string, stack: string): string {
  const input = `${name.toLowerCase().trim()}-${stack.toLowerCase().trim()}`;
  const hash = hashString(input);
  const index = hash % BUILDER_CLASSES.length;
  return BUILDER_CLASSES[index];
}

export function getRandomBuilderClass(exclude?: string): string {
  const available = exclude
    ? BUILDER_CLASSES.filter(c => c !== exclude)
    : [...BUILDER_CLASSES];
  const index = Math.floor(Math.random() * available.length);
  return available[index];
}
