import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The shadows of `globals.css`. Without their names, `shadow-control` reads as the color of a shadow and is kept beside
// the `shadow-none` that should replace it.
const twMerge = extendTailwindMerge({
  extend: { theme: { shadow: ["card", "control", "dialog", "menu"] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
