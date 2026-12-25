import { toast } from "sonner";

export async function copyArticleLink(link: string) {
  try {
    await navigator.clipboard.writeText(link);
    toast.success("Link copied.");
  } catch {
    toast.error("Unable to copy the link.");
  }
}
