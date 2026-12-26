# Identity

How accounts and sessions work. The rules are in the [domain page](../../domain/identity/README.md).

- [Resetting a password from the command line](password-reset.md)

Better Auth owns the credentials, sessions, verifications and roles, in the `user`, `account`, `session` and `verification`
tables. `apps/api/src/auth.ts` configures it and serves it under `/api/auth/*`.

| Client | Session |
| --- | --- |
| Dashboard | HttpOnly cookie. The routes and the API both check the `admin` role |
| Mobile | Same cookie, kept in Expo SecureStore by the Better Auth Expo client |

The users page of the dashboard calls the Better Auth `admin` plugin. No tRPC procedure manages accounts.

## Settings

- `BETTER_AUTH_SECRET`: random secret of at least 32 characters, required in production.
- `BETTER_AUTH_URL`: public origin of the API, such as `https://api.basango.ngandu.dev`.
- `BETTER_AUTH_COOKIE_DOMAIN`: shared domain, such as `.basango.ngandu.dev`, when the API and the dashboard are on different
  subdomains.

The [production stack](../infra/docker.md#production-stack) sets all three.

## Password reset emails

The API sends the link through SMTP. The `BASANGO_SMTP_*` settings are in the
[environment guide](../infra/environment.md#email). In development, Mailpit receives every email at http://localhost:8025.

The dashboard gives its own origin as the destination of the link and Better Auth accepts it only if it is an allowed origin.
The mobile application uses `basango://reset-password`.

A failed delivery is logged and not shown to the person, so that the form does not reveal which addresses have an account.
