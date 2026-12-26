import { Share } from "react-native";

import type { ArticleDetails } from "#mobile/features/content/types";

type SharedArticle = Pick<ArticleDetails, "link" | "title">;

export async function shareArticle({ link, title }: SharedArticle): Promise<void> {
  await Share.share({ message: `${title}\n${link}`, title, url: link });
}
