import { signUpSchema } from "@basango/domain/models";
import { Controller } from "react-hook-form";
import type z from "zod";

import { authClient } from "#mobile/application/auth/auth-client";
import { useZodForm } from "#mobile/application/hooks/use-zod-form";
import { getAuthErrorMessage } from "#mobile/features/identity/auth/auth-error";
import { AuthScreen, AuthScreenLink } from "#mobile/features/identity/auth/components/auth-screen";
import { LegalNotice } from "#mobile/features/identity/auth/components/legal-notice";
import { Button } from "#mobile/ui/components/button";
import { FormMessage } from "#mobile/ui/components/form-message";
import { Input } from "#mobile/ui/components/input";
import { PasswordInput } from "#mobile/ui/components/password-input";

type SignUpForm = z.infer<typeof signUpSchema>;

export function SignUpScreen() {
  const form = useZodForm(signUpSchema, {
    defaultValues: { email: "", name: "", password: "" },
    mode: "onChange",
  });
  const error = form.formState.errors.root?.message;

  async function handleSignUp(values: SignUpForm) {
    form.clearErrors("root");

    const result = await authClient.signUp.email(values);

    if (result.error) {
      form.setError("root", {
        message: getAuthErrorMessage(result.error, "Impossible de créer votre compte."),
      });
    }
  }

  return (
    <AuthScreen
      description="Rejoignez Basango et suivez l’actualité congolaise."
      footer={
        <>
          <LegalNotice />
          <AuthScreenLink
            href="/(auth)/sign-in"
            label="Se connecter"
            question="Vous avez un compte ?"
          />
        </>
      }
      title="Créer un compte"
    >
      <Controller
        control={form.control}
        name="name"
        render={({ field, fieldState }) => (
          <Input
            autoComplete="name"
            error={fieldState.error?.message}
            label="Nom complet"
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            placeholder="Votre nom"
            value={field.value}
          />
        )}
      />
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
            placeholder="vous@exemple.com"
            value={field.value}
          />
        )}
      />
      <Controller
        control={form.control}
        name="password"
        render={({ field, fieldState }) => (
          <PasswordInput
            autoComplete="new-password"
            error={fieldState.error?.message}
            label="Mot de passe"
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            onSubmitEditing={() => void form.handleSubmit(handleSignUp)()}
            placeholder="8 caractères minimum"
            returnKeyType="go"
            value={field.value}
          />
        )}
      />
      <FormMessage>{error}</FormMessage>
      <Button
        disabled={!form.formState.isValid && !form.formState.errors.root}
        isLoading={form.formState.isSubmitting}
        onPress={form.handleSubmit(handleSignUp)}
      >
        Créer un compte
      </Button>
    </AuthScreen>
  );
}
