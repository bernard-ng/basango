import { requestPasswordResetSchema } from "@basango/domain/models";
import { Controller } from "react-hook-form";
import type z from "zod";

import { authClient } from "#mobile/application/auth/auth-client";
import { useZodForm } from "#mobile/application/hooks/use-zod-form";
import { getAuthErrorMessage } from "#mobile/features/identity/auth/auth-error";
import { AuthScreen, AuthScreenLink } from "#mobile/features/identity/auth/components/auth-screen";
import { Button } from "#mobile/ui/components/button";
import { FormMessage } from "#mobile/ui/components/form-message";
import { Input } from "#mobile/ui/components/input";

type ForgotPasswordForm = z.infer<typeof requestPasswordResetSchema>;

export function ForgotPasswordScreen() {
  const form = useZodForm(requestPasswordResetSchema, {
    defaultValues: { email: "" },
    mode: "onChange",
  });
  const message = form.formState.errors.root?.message;

  async function handleRequest(values: ForgotPasswordForm) {
    form.clearErrors("root");

    const result = await authClient.requestPasswordReset({
      email: values.email,
      redirectTo: "basango://reset-password",
    });

    if (result.error) {
      form.setError("root", {
        message: getAuthErrorMessage(
          result.error,
          "Impossible d’envoyer le lien de réinitialisation.",
        ),
      });
      return;
    }

    form.setError("root", {
      message: "Si cette adresse est associée à un compte, un lien vient de vous être envoyé.",
      type: "success",
    });
  }

  const isSuccess = form.formState.errors.root?.type === "success";

  return (
    <AuthScreen
      description="Entrez votre adresse e-mail pour recevoir un lien de réinitialisation."
      footer={
        <AuthScreenLink
          href="/(auth)/sign-in"
          label="Se connecter"
          question="Vous connaissez votre mot de passe ?"
        />
      }
      title="Mot de passe oublié"
    >
      <Controller
        control={form.control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            autoCapitalize="none"
            autoComplete="email"
            error={fieldState.error?.message}
            keyboardType="email-address"
            label="Adresse e-mail"
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            onSubmitEditing={() => void form.handleSubmit(handleRequest)()}
            placeholder="vous@exemple.com"
            returnKeyType="go"
            value={field.value}
          />
        )}
      />
      <FormMessage tone={isSuccess ? "success" : "danger"}>{message}</FormMessage>
      <Button
        disabled={!form.formState.isValid && !form.formState.errors.root}
        isLoading={form.formState.isSubmitting}
        onPress={form.handleSubmit(handleRequest)}
      >
        Envoyer le lien
      </Button>
    </AuthScreen>
  );
}
