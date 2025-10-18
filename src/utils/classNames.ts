import clsx, { ClassValue } from 'clsx';

/**
 * Utility function to merge class names
 * Uses clsx for conditional class merging
 */
export function classNames(...classes: ClassValue[]): string {
  return clsx(classes);
}
