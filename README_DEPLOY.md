# Deploying the Dashboard with Supabase, GitHub, and Prisma

This document describes the minimal steps to connect Supabase + Prisma and automate deployments via GitHub Actions.

1) Local setup

- Copy `.env.example` to `.env` and replace `[YOUR-PASSWORD]` with your Supabase DB password. Do NOT commit `.env`.

PowerShell example:

```powershell
copy .env.example .env
# Edit .env to set the password for DATABASE_URL and DIRECT_URL
npm install
# Verify Prisma can connect (DIRECT_URL is preferred for migrations):
$env:DIRECT_URL = "postgresql://postgres.nmvjxznnycvbkeyyarey:<PASSWORD>@aws-0-us-west-2.pooler.supabase.com:5432/postgres"
npx prisma db push
npx prisma generate
```

2) GitHub secrets (set in repository Settings > Secrets & variables > Actions)

- `DATABASE_URL` — production pooled connection string (with password).
- `DIRECT_URL` — direct DB connection used for migrations.
- `SUPABASE_URL` — https://...supabase.co (from your project).
- `SUPABASE_ANON_KEY` — public anon key (for client usage if necessary).
- `SUPABASE_SERVICE_ROLE_KEY` — server-side role key (keep secret).
- `SUPABASE_ACCESS_TOKEN` — Supabase CLI token (optional, for CLI deploy in workflow).
- `SUPABASE_REF` — your Supabase project ref (e.g., nmvjxznnycvbkeyyarey).

3) Workflow

- The included workflow at `.github/workflows/prisma-deploy.yml` will:
  - install deps, run `prisma generate`, run `prisma db push` using `DATABASE_URL`, and build the project.
  - optionally install the Supabase CLI and run `supabase deploy` when `SUPABASE_ACCESS_TOKEN` and `SUPABASE_REF` are provided as secrets.

4) Troubleshooting common `prisma db push` failures

- Ensure `DIRECT_URL` (or `DATABASE_URL`) is valid and includes the correct password and host/port.
- For local runs, export `DIRECT_URL` into your environment before running `npx prisma db push`.
- If you see SSL or connection-pool errors, try toggling the `?pgbouncer=true` query string (use direct connection for migrations).

5) Next steps I can take for you

- If you provide the DB password (or confirm you will set the repo secrets), I can:
  - run `npx prisma db push` locally in the workspace to verify migrations succeed
  - update `prisma/schema.prisma` if the schema is missing or needs adjustments
  - add a deploy step tailored to your hosting choice (Supabase hosting, Vercel, Netlify)

Security reminder: Never commit secrets or passwords to the repo. Use GitHub Secrets for CI.