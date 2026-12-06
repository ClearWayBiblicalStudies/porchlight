# porchlight

Porch Light™ — Florida TNR & stray rescue network (static app: Supabase auth + Leaflet map).

## Setup
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. `cp .env.example .env` and fill in `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
3. `node build-config.js` to generate `config.js` (gitignored).
4. Serve the folder, e.g. `python3 -m http.server 8000`, and open `http://localhost:8000`.

The previously committed key was exposed in git history; rotate it in Supabase.

New users are assigned the `Neighbor` role. Grant `Verified Trapper` only after
reviewing the person, by updating their profile from the Supabase SQL editor or
an admin-only tool. The app's row-level security policies prevent users from
setting or changing their own role.
