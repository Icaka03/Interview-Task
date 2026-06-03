import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { CDN_BASE, LEGACY_CDN_PATH, LEGACY_PATH } from "./constants";

/** Merges Tailwind CSS classes with conflict resolution using clsx + tailwind-merge. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Creates a debounced version of the given function that delays invocation by `wait` milliseconds. */
export function debounce<T extends (...args: unknown[]) => unknown>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function imageNormalizer(image: string) {
  if (image.includes(LEGACY_PATH)) {
    const filename = image.replace(LEGACY_PATH, "");
    return `${CDN_BASE}/${LEGACY_CDN_PATH}${filename}`;
  }
  return image;
}
