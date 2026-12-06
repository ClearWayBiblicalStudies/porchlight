# Porch Light

Florida neighborhood TNR map and stray-rescue workspace.

## Set up Supabase

1. In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql).
2. In `config.js`, set `window.SUPABASE_URL` to the project URL and
   `window.SUPABASE_ANON_KEY` to the project's **publishable** key. Never use a
   `service_role` or secret key in this browser app.
3. In Supabase Authentication settings, enable email/password sign-in. If email
   confirmation is enabled, users must confirm their email before signing in.
4. Add the deployed site URL to Supabase's allowed redirect URLs.

Serve the repository root with a static web server, or deploy it to Vercel. The
page loads its public Supabase configuration from `config.js`.

New accounts receive the `Neighbor` role. Grant `Verified Trapper` only after
reviewing the person, using an administrator account or the Supabase SQL Editor.
Row-level security prevents users from assigning that role to themselves.
