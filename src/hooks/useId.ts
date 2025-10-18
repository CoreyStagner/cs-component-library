import { useId as useReactId } from 'react';

/**
 * Hook to generate unique IDs for accessibility
 * Falls back to a simple counter for React versions < 18
 */
let idCounter = 0;

export function useId(prefix?: string): string {
  try {
    // Use React 18's built-in useId if available
    const id = useReactId();
    return prefix ? `${prefix}-${id}` : id;
  } catch {
    // Fallback for React < 18
    const id = `id-${++idCounter}`;
    return prefix ? `${prefix}-${id}` : id;
  }
}
