import { loginSchema } from "@basango/domain/models";
import { Controller } from "react-hook-form";
import type z from "zod";

import { authClient } from "#mobile/application/auth/auth-client";
import { useZodForm } from "#mobile/application/hooks/use-zod-form";
import { getAuthErrorMessage } from "#mobile/features/identity/auth/auth-error";
import { AuthScreen, AuthScreenLink } from "#mobile/features/identity/auth/components/auth-screen";
import { Button } from "#mobile/ui/components/button";
import { FormMessage } from "#mobile/ui/components/form-message";
import { Input } from "#mobile/ui/components/input";
import { PasswordInput } from "#mobile/ui/components/password-input";

type LoginForm = z.infer<typeof loginSchema>;

export function SignInScreen() {
  const form = useZodForm(loginSchema, {
    defaultValues: { email: "", password: "" },
    mode: "onChange",
  });
  const error = form.formState.errors.root?.message;

  async function handleSignIn(values: LoginForm) {
    form.clearErrors("root");

    const result = await authClient.signIn.email(values);

    if (result.error) {
      form.setError("root", {
        message: getAuthErrorMessage(
          result.error,
          "Vérifiez votre adresse e-mail et votre mot de passe.",
        ),
      });
    }
  }

  return (
    <AuthScreen
      description="Connectez-vous pour retrouver vos sources et vos signets."
      footer={
        <AuthScreenLink
          href="/(auth)/sign-up"
          label="Créer un compte"
          question="Vous n’avez pas de compte ?"
        />
      }
      title="Bon retour sur Basango"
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
            error={fieldState.error?.message}
            label="Mot de passe"
            onBlur={field.onBlur}
            onChangeText={field.onChange}
            onSubmitEditing={() => void form.handleSubmit(handleSignIn)()}
            placeholder="Votre mot de passe"
            returnKeyType="go"
            value={field.value}
          />
        )}
      />
      <AuthScreenLink align="right" href="/(auth)/forgot-password" label="Mot de passe oublié ?" />
      <FormMessage>{error}</FormMessage>
      <Button
        disabled={!form.formState.isValid && !form.formState.errors.root}
        isLoading={form.formState.isSubmitting}
        onPress={form.handleSubmit(handleSignIn)}
      >
        Se connecter
      </Button>
    </AuthScreen>
  );
}
