import { cn } from "@basango/ui/lib/utils";
import { NewspaperIcon } from "lucide-react";

type BrandMarkProps = { className?: string };

/** The mark of Basango: a newspaper on a tile in the primary color. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground",
        className,
      )}
    >
      <NewspaperIcon className="size-3/5" />
    </span>
  );
}
