"use client";

import { requestPasswordResetSchema } from "@basango/domain/models";
import { Field, FieldError, FieldLabel } from "@basango/ui/components/field";
import { Input } from "@basango/ui/components/input";
import { SubmitButton } from "@basango/ui/components/submit-button";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { toast } from "sonner";

import { authClient } from "#dashboard/app/auth/auth-client";
import { getUrl } from "#dashboard/app/environment";
import { useZodForm } from "#dashboard/app/hooks/use-zod-form";

import {
  AuthFieldGroup,
  AuthPanel,
  AuthStatus,
  AuthStatusAction,
  AuthTextButton,
} from "./auth-panel";

export function ForgotPasswordForm() {
  const [isPending, setIsPending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = useZodForm(requestPasswordResetSchema, {
    defaultValues: { email: "" },
  });

  async function handleSubmit({ email }: { email: string }) {
    setIsPending(true);

    try {
      const result = await authClient.requestPasswordReset({
        email,
        redirectTo: `${getUrl()}/reset-password`,
      });

      if (result.error) {
        throw new Error(result.error.message ?? "Unable to request a password reset.");
      }

      setIsSubmitted(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to request a password reset. Try again.";

      toast.error(message);
    } finally {
      setIsPending(false);
    }
  }

  if (isSubmitted) {
    return (
      <AuthStatus
        description="If an account matches that address, we sent it a password reset link. It expires in 30 minutes. Check your spam folder if it does not arrive."
        status="sent"
        title="Check your email"
      >
        <AuthStatusAction render={<Link to="/login" />}>Back to login</AuthStatusAction>
        <AuthTextButton onClick={() => setIsSubmitted(false)} type="button">
          Try another email
        </AuthTextButton>
      </AuthStatus>
    );
  }

  return (
    <AuthPanel
      description="Enter your email and we will send you a secure reset link."
      title="Forgot your password?"
    >
      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <AuthFieldGroup>
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="email"
                  autoFocus
                  disabled={isPending}
                  id={field.name}
                  placeholder="m@example.com"
                  type="email"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <SubmitButton isSubmitting={isPending}>Send reset link</SubmitButton>

          <AuthTextButton nativeButton={false} render={<Link to="/login" />}>
            Back to login
          </AuthTextButton>
        </AuthFieldGroup>
      </form>
    </AuthPanel>
  );
}
