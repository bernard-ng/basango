# Identity

Identity decides who may use Basango. The code is in the [technical guide](../../technical/identity/README.md).

## Accounts and roles

- Anyone can create an account in the mobile application. A new account is a reader.
- Reading requires an account.
- Only an administrator can open the dashboard. The first one is
  [appointed in the database](../../technical/infra/docker.md#first-administrator).
- An administrator can create, edit, ban and delete accounts, choose a new password for them and close their sessions.
- An email address belongs to one account, whatever the case.

## Passwords

A password has 8 to 72 characters. A forgotten one is replaced through a link sent by email. The link works once, for 30
minutes. Changing the password this way closes every session of the account.

## Sessions

A session lasts seven days and is extended while it is used.

## Machines

Crawlers and AI clients have no account. Each kind has its own key, and one key never opens what the other protects.
