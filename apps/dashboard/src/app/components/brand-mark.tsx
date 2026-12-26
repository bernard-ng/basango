import { cn } from "@basango/ui/lib/utils";

type BrandMarkProps = { className?: string };

/**
 * The mark of Basango: an open newspaper. It is navy on a light theme and blue on a dark one, where navy disappears.
 * The same drawing is in `src/assets/brand`, for what does not follow the theme, such as the favicon.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-5 shrink-0", className)}
      fill="none"
      viewBox="0 0 231.79 234"
    >
      <path
        className="fill-[#051336] dark:fill-[#007aff]"
        d="M0.00 13.17Q0.00 0.00 12.39 4.46L103.50 37.26Q115.89 41.72 128.29 37.26L219.39 4.46Q231.79 0.00 231.79 13.17L231.79 179.11Q231.79 192.28 219.39 196.74L128.29 229.54Q115.89 234.00 103.50 229.54L12.39 196.74Q0.00 192.28 0.00 179.11Z"
      />
      <path
        d="M26.34 43.72L100.09 70.27L100.09 141.39L26.34 114.84ZM26.34 138.55L100.09 165.10L100.09 191.44L26.34 164.89ZM131.70 70.27L205.45 43.72L205.45 70.06L131.70 96.61ZM131.70 117.68L205.45 91.13L205.45 117.47L131.70 144.02ZM131.70 165.10L205.45 138.55L205.45 164.89L131.70 191.44Z"
        fill="#ffffff"
      />
    </svg>
  );
}
