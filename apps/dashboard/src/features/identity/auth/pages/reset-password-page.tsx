import { AuthLayout } from "#dashboard/app/components/auth-layout";

import { ResetPasswordForm } from "../components/reset-password-form";

type ResetPasswordPageProps = {
  token?: string;
};

export function ResetPasswordPage({ token }: ResetPasswordPageProps) {
  return (
    <AuthLayout>
      <ResetPasswordForm token={token} />
    </AuthLayout>
  );
}
