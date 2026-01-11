# Deployment checklist

1. Add the following GitHub repository Secrets (Settings → Secrets & variables → Actions):

- `DATABASE_URL` — pooled connection string used at runtime (include password).
- `DIRECT_URL` — direct Postgres connection for migrations (include password).
- `SUPABASE_URL` — your Supabase URL (e.g., https://nmvjxznnycvbkeyyarey.supabase.co).
- `SUPABASE_ANON_KEY` — public anon key from Supabase Project → API.
- `SUPABASE_SERVICE_ROLE_KEY` — service role key (server-only).
- `SUPABASE_ACCESS_TOKEN` — token for the Supabase CLI to allow deploys from CI.
- `SUPABASE_REF` — your Supabase project ref (e.g., nmvjxznnycvbkeyyarey).

2. Push to `main` to trigger the workflow. The workflow will:

- Install dependencies, run `prisma generate`, and `prisma db push` using `DATABASE_URL`.
- Build the project and upload build artifacts for inspection.
- Deploy to Supabase when `SUPABASE_ACCESS_TOKEN` and `SUPABASE_REF` are set and the push is to `main`.

3. Manual deploy (from local machine):

```bash
export SUPABASE_ACCESS_TOKEN="<token>"
export SUPABASE_REF="<ref>"
./scripts/deploy.sh
```

4. Security reminders

- Never commit `.env` or secrets. Use GitHub Secrets for CI.
- The `SUPABASE_SERVICE_ROLE_KEY` grants elevated privileges — keep it secret.
