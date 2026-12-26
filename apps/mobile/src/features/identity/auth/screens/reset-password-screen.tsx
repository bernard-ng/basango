import { resetPasswordSchema } from "@basango/domain/models";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Controller } from "react-hook-form";
import type z from "zod";

import { authClient } from "#mobile/application/auth/auth-client";
import { useZodForm } from "#mobile/application/hooks/use-zod-form";
import { AuthScreen } from "#mobile/features/identity/auth/components/auth-screen";
import { Button } from "#mobile/ui/components/button";
import { FormMessage } from "#mobile/ui/components/form-message";
import { PasswordInput } from "#mobile/ui/components/password-input";

import { getAuthErrorMessage } from "../auth-error";

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

export function ResetPasswordScreen() {
  const params = useLocalSearchParams<{ token?: string | string[] }>();
  const router = useRouter();
  const token = firstParam(params.token);
  const form = useZodForm(resetPasswordSchema, {
    defaultValues: { confirmPassword: "", password: "" },
    mode: "onChange",
  });
  const error = form.formState.errors.root?.message;

  async function handleReset(values: ResetPasswordForm) {
    if (!token) {
      form.setError("root", { message: "Ce lien de réinitialisation est incomplet." });
      return;
    }

    form.clearErrors("root");

    const result = await authClient.resetPassword({ newPassword: values.password, token });

    if (result.error) {
      form.setError("root", {
        message: getAuthErrorMessage(result.error, "Ce lien est invalide ou a expiré."),
      });
      return;
    }

    router.replace("/(auth)/sign-in");
  }

  return (
    <AuthScreen
      description="Choisissez un mot de passe d’au moins huit caractères."
      title="Nouveau mot de passe"
    >
      <Controller
        control={form.control}
        name="password"
        render={({ field, fieldState }) => (
          <PasswordInput
            autoComplete="new-password"
            error={fieldState.error?.message}
            label="Nouveau mot de passe"
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            value={field.value}
          />
        )}
      />
      <Controller
        control={form.control}
        name="confirmPassword"
        render={({ field, fieldState }) => (
          <PasswordInput
            autoComplete="new-password"
            error={fieldState.error?.message}
            label="Confirmer le mot de passe"
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            onSubmitEditing={() => void form.handleSubmit(handleReset)()}
            returnKeyType="go"
            value={field.value}
          />
        )}
      />
      <FormMessage>{error}</FormMessage>
      <Button
        disabled={(!form.formState.isValid && !form.formState.errors.root) || !token}
        isLoading={form.formState.isSubmitting}
        onPress={form.handleSubmit(handleReset)}
      >
        Enregistrer le mot de passe
      </Button>
    </AuthScreen>
  );
}

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}
