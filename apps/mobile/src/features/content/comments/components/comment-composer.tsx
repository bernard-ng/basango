import { createCommentSchema } from "@basango/domain/models/public";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowUpIcon } from "lucide-react-native";
import { Controller } from "react-hook-form";
import { StyleSheet } from "react-native";
import { initialWindowMetrics } from "react-native-safe-area-context";
import { Input as TamaguiInput, XStack, YStack } from "tamagui";

import { useZodForm } from "#mobile/application/hooks/use-zod-form";
import { useTRPC } from "#mobile/application/trpc/client";
import { FormMessage } from "#mobile/ui/components/form-message";
import { IconButton } from "#mobile/ui/components/icon-button";
import { useIsKeyboardVisible } from "#mobile/ui/hooks/use-is-keyboard-visible";
import { useAppColors } from "#mobile/ui/theme";

const commentFormSchema = createCommentSchema.pick({ content: true });

// The insets of the screen count the tab bar, which this sheet covers.
const homeIndicatorHeight = initialWindowMetrics?.insets.bottom ?? 0;

type CommentComposerProps = { articleId: string };

/** The field of a new comment. It stays above the keyboard, like the one of a conversation. */
export function CommentComposer({ articleId }: CommentComposerProps) {
  const colors = useAppColors();
  const isKeyboardVisible = useIsKeyboardVisible();
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const form = useZodForm(commentFormSchema, {
    defaultValues: { content: "" },
    mode: "onChange",
  });
  const createComment = useMutation(
    trpc.public.comments.create.mutationOptions({
      onError(error) {
        form.setError("root", {
          message: error.message || "Impossible de publier ce commentaire.",
        });
      },
      onSuccess() {
        void queryClient.invalidateQueries(trpc.public.comments.list.queryFilter({ articleId }));
        form.reset();
      },
    }),
  );
  const { errors, isValid } = form.formState;

  return (
    <YStack
      backgroundColor="$card"
      borderTopColor="$separator"
      borderTopWidth={StyleSheet.hairlineWidth}
      gap={6}
      paddingBottom={isKeyboardVisible ? 10 : homeIndicatorHeight + 10}
      paddingHorizontal={12}
      paddingTop={10}
    >
      <FormMessage>{errors.root?.message}</FormMessage>
      <XStack
        alignItems="flex-end"
        backgroundColor="$field"
        borderColor="$fieldBorder"
        borderRadius={22}
        borderWidth={1}
        paddingLeft={16}
        paddingRight={5}
      >
        <Controller
          control={form.control}
          name="content"
          render={({ field }) => (
            <TamaguiInput
              accessibilityLabel="Votre commentaire"
              backgroundColor="transparent"
              borderWidth={0}
              color="$color"
              flex={1}
              fontSize={16}
              lineHeight={21}
              maxHeight={120}
              minHeight={42}
              multiline
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              paddingHorizontal={0}
              paddingVertical={10}
              placeholder="Ajouter un commentaire"
              placeholderTextColor="$placeholder"
              value={field.value}
            />
          )}
        />
        <IconButton
          accessibilityLabel="Publier"
          backgroundColor="$primary"
          disabled={(!isValid && !errors.root) || createComment.isPending}
          height={32}
          hitSlop={8}
          marginBottom={5}
          onPress={form.handleSubmit((values) => createComment.mutate({ articleId, ...values }))}
          pressStyle={{ backgroundColor: "$primaryPress" }}
          width={32}
        >
          <ArrowUpIcon color={colors.primaryForeground} size={18} strokeWidth={2.4} />
        </IconButton>
      </XStack>
    </YStack>
  );
}
