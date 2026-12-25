import { Button } from "@basango/ui/components/button";
import { FieldGroup } from "@basango/ui/components/field";
import { cn } from "@basango/ui/lib/utils";
import { MailCheckIcon, ShieldCheckIcon, TriangleAlertIcon } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

type AuthPanelProps = {
  children: ReactNode;
  description: ReactNode;
  title: ReactNode;
};

type AuthStatusKind = "done" | "invalid" | "sent";

type AuthStatusProps = {
  /** Links and quiet buttons. */
  children: ReactNode;
  description: ReactNode;
  status: AuthStatusKind;
  title: ReactNode;
};

type AuthStatusActionProps = {
  children: ReactNode;
  /** The router link to the page that the action opens. */
  render: ReactElement;
};

const statusIcons = {
  done: ShieldCheckIcon,
  invalid: TriangleAlertIcon,
  sent: MailCheckIcon,
} as const;

export function AuthPanel({ children, description, title }: AuthPanelProps) {
  return (
    <section aria-labelledby="auth-page-title" className="flex flex-col gap-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="type-auth-title text-balance" id="auth-page-title">
          {title}
        </h1>
        <p className="type-auth-description text-pretty">{description}</p>
      </div>
      {children}
    </section>
  );
}

/** What happened to a request or to a link, in place of the form. */
export function AuthStatus({ children, description, status, title }: AuthStatusProps) {
  const Icon = statusIcons[status];

  return (
    <section
      className="flex flex-col items-center gap-6 text-center"
      role={status === "invalid" ? "alert" : "status"}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-11 items-center justify-center rounded-xl",
          status === "invalid" ? "bg-danger/12 text-danger" : "bg-success/12 text-success-strong",
        )}
      >
        <Icon className="size-6" />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="type-auth-title text-balance">{title}</h1>
        <p className="type-auth-description text-pretty">{description}</p>
      </div>
      <div className="flex flex-col items-center gap-2">{children}</div>
    </section>
  );
}

/** The fields and the actions of a sign-in form. The fields are taller than in the application. */
export function AuthFieldGroup({ children }: { children: ReactNode }) {
  return (
    <FieldGroup className="**:data-[slot=button]:min-h-11 **:data-[slot=button]:w-full **:data-[slot=input]:h-11 **:data-[slot=input]:px-3.5">
      {children}
    </FieldGroup>
  );
}

export function AuthStatusAction({ children, render }: AuthStatusActionProps) {
  return (
    <Button className="min-h-9" nativeButton={false} render={render} variant="outline">
      {children}
    </Button>
  );
}

export function AuthTextButton({
  className,
  ...props
}: Omit<ComponentProps<typeof Button>, "variant">) {
  return <Button className={cn("text-muted-foreground", className)} variant="ghost" {...props} />;
}
