import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageCircleIcon } from "lucide-react-native";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, ScrollView, useWindowDimensions } from "react-native";

import { authClient } from "#mobile/application/auth/auth-client";
import { useTRPC } from "#mobile/application/trpc/client";
import { EmptyState, ErrorState, LoadingState } from "#mobile/ui/components/status-state";
import { screenGutter } from "#mobile/ui/layout";

import { CommentComposer } from "./comment-composer";
import { CommentItem } from "./comment-item";

type ArticleCommentsProps = {
  articleId: string;
};

export function ArticleComments({ articleId }: ArticleCommentsProps) {
  const session = authClient.useSession();
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const { height: windowHeight } = useWindowDimensions();
  const [sheetHeight, setSheetHeight] = useState(windowHeight);
  const comments = useQuery(
    trpc.public.comments.list.queryOptions({ articleId, limit: 50, page: 1 }),
  );
  const deleteComment = useMutation(
    trpc.public.comments.delete.mutationOptions({
      onError(error) {
        Alert.alert("Suppression impossible", error.message || "Réessayez dans un instant.");
      },
      onSuccess() {
        void queryClient.invalidateQueries(trpc.public.comments.list.queryFilter({ articleId }));
      },
    }),
  );

  function handleDelete(id: string) {
    Alert.alert("Supprimer le commentaire ?", "Cette action est définitive.", [
      { style: "cancel", text: "Annuler" },
      { onPress: () => deleteComment.mutate({ id }), style: "destructive", text: "Supprimer" },
    ]);
  }

  // The sheet starts below the top of the screen, and the keyboard is measured from there.
  return (
    <KeyboardAvoidingView
      behavior="padding"
      collapsable={false}
      keyboardVerticalOffset={windowHeight - sheetHeight}
      onLayout={(event) => setSheetHeight(event.nativeEvent.layout.height)}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, gap: 24, padding: screenGutter }}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
        {comments.isPending ? <LoadingState label="Chargement des commentaires…" /> : null}
        {comments.isError ? (
          <ErrorState
            description="Impossible de charger les commentaires."
            onRetry={() => void comments.refetch()}
          />
        ) : null}
        {comments.isSuccess && comments.data.items.length === 0 ? (
          <EmptyState
            description="Lancez la conversation autour de cet article."
            icon={MessageCircleIcon}
            title="Aucun commentaire"
          />
        ) : null}
        {comments.data?.items.map((comment) => (
          <CommentItem
            comment={comment}
            key={comment.id}
            onDelete={
              comment.author.id === session.data?.user.id
                ? () => handleDelete(comment.id)
                : undefined
            }
          />
        ))}
      </ScrollView>
      <CommentComposer articleId={articleId} />
    </KeyboardAvoidingView>
  );
}
