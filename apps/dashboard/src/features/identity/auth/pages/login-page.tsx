import { AuthLayout } from "#dashboard/app/components/auth-layout";

import { LoginForm } from "../components/login-form";

type LoginPageProps = {
  returnTo?: string;
};

export function LoginPage({ returnTo }: LoginPageProps) {
  return (
    <AuthLayout>
      <LoginForm returnTo={returnTo} />
    </AuthLayout>
  );
}
