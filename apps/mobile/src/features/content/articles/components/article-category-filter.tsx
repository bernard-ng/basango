import { useQuery } from "@tanstack/react-query";
import { YStack } from "tamagui";

import { useTRPC } from "#mobile/application/trpc/client";
import { Button } from "#mobile/ui/components/button";
import { PillGroup } from "#mobile/ui/components/pill-group";
import { screenGutter } from "#mobile/ui/layout";

const allCategories = "";

type ArticleCategoryFilterProps = {
  onChange: (categoryId: string | undefined) => void;
  selectedCategoryId?: string;
};

export function ArticleCategoryFilter({
  onChange,
  selectedCategoryId,
}: ArticleCategoryFilterProps) {
  const trpc = useTRPC();
  const categories = useQuery(trpc.public.categories.list.queryOptions());

  if (categories.isError) {
    return (
      <Button
        alignSelf="flex-start"
        marginLeft={screenGutter}
        onPress={() => void categories.refetch()}
        size="small"
        variant="secondary"
      >
        Réessayer les catégories
      </Button>
    );
  }

  // The height of the pills, so that the page does not move when they arrive.
  return (
    <YStack minHeight={30}>
      <PillGroup
        label="Catégories"
        onChange={(value) => onChange(value === allCategories ? undefined : value)}
        options={[
          { label: "Tout", value: allCategories },
          ...(categories.data ?? []).map(({ id, name }) => ({ label: name, value: id })),
        ]}
        value={selectedCategoryId ?? allCategories}
      />
    </YStack>
  );
}
