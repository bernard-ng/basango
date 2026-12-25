"use client";

import { loginSchema } from "@basango/domain/models";
import { Field, FieldError, FieldLabel } from "@basango/ui/components/field";
import { Input } from "@basango/ui/components/input";
import { SubmitButton } from "@basango/ui/components/submit-button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Controller } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { authClient, hasAdminRole } from "#dashboard/app/auth/auth-client";
import { useZodForm } from "#dashboard/app/hooks/use-zod-form";

import { AuthFieldGroup, AuthPanel } from "./auth-panel";

type LoginValues = z.infer<typeof loginSchema>;

type LoginFormProps = {
  returnTo?: string;
};

export function LoginForm({ returnTo }: LoginFormProps) {
  const router = useRouter();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const form = useZodForm(loginSchema, {
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: LoginValues) => {
      const result = await authClient.signIn.email(values);
      if (result.error) {
        throw new Error(result.error.message ?? "Invalid credentials.");
      }
      if (!result.data || !hasAdminRole(result.data.user.role)) {
        await authClient.signOut();
        throw new Error("This account does not have dashboard access.");
      }
      return result.data;
    },
    onError(error) {
      toast.error(error.message ?? "Unable to login. Try again.");
    },
    async onSuccess() {
      toast.success("Successfully logged in.");
      form.reset();
      await queryClient.invalidateQueries();

      const destination =
        returnTo?.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/dashboard";
      await navigate({ to: destination });
      await router.invalidate();
    },
  });

  const handleSubmit = (values: LoginValues) => mutation.mutate(values);

  return (
    <AuthPanel description="Use the account your administrator gave you." title="Log in to Basango">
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
                  disabled={mutation.isPending}
                  id={field.name}
                  placeholder="m@example.com"
                  type="email"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <div className="flex items-center">
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Link
                    className="ml-auto text-muted-foreground text-xs underline-offset-4 transition-colors duration-150 hover:text-foreground hover:underline"
                    to="/forgot-password"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="current-password"
                  disabled={mutation.isPending}
                  id={field.name}
                  type="password"
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <SubmitButton isSubmitting={mutation.isPending}>Log in</SubmitButton>
        </AuthFieldGroup>
      </form>
    </AuthPanel>
  );
}
