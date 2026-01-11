#!/usr/bin/env bash
set -euo pipefail

if [ -z "${SUPABASE_ACCESS_TOKEN:-}" ] || [ -z "${SUPABASE_REF:-}" ]; then
  echo "SUPABASE_ACCESS_TOKEN and SUPABASE_REF must be set"
  exit 1
fi

npm ci
npx prisma generate
npx prisma db push --accept-data-loss

npm run build || true

# Deploy public directory to Supabase (if using Supabase static hosting)
if command -v supabase >/dev/null 2>&1; then
  supabase login --token "$SUPABASE_ACCESS_TOKEN"
  supabase projects deploy --project-ref "$SUPABASE_REF" --dir public || supabase deploy --project-ref "$SUPABASE_REF"
else
  echo "supabase CLI not found; install with 'npm i -g supabase' to deploy"
fi
