# CREMABONN Digital Menu Website

A mobile-friendly, QR-code-ready display menu for CREMABONN Cafe & Bakery, Infinity Benchmark, Salt Lake Sector V, Kolkata.

## What is included

- Public customer menu with search and category filter.
- Product names and INR prices; unavailable items are hidden.
- Counter-only ordering notice. There is no cart, checkout, payment or online order flow.
- Admin login using Supabase Auth.
- Owner/manager roles. Both can add items and update availability; only owners can delete items.
- Database Row Level Security (RLS) policies; no public admin registration.
- All 16 menu categories and the supplied menu list are included as seed data for offline preview.

## Requirements

- Node.js 20.9 or newer
- A Supabase project (free tier is sufficient to start)
- Vercel account for deployment (optional)

## 1. Install and run locally

```bash
npm install
cp .env.example .env.local
```

Create a Supabase project, then copy the Project URL and anon/public key into `.env.local`.

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Run:

```bash
npm run dev
```

Open http://localhost:3000

Without Supabase environment variables, the customer menu uses the included local seed menu. Admin login and persistent editing require Supabase.

## 2. Create database

In Supabase Dashboard, open SQL Editor and run the complete `supabase/schema.sql`.

## 3. Create the first owner account

1. In Supabase Dashboard, open Authentication > Users.
2. Add the owner's email and a strong password. Disable public sign-ups in Authentication settings.
3. Copy the user's UUID from the Users table.
4. In SQL Editor, run this statement with the real UUID:

```sql
insert into public.admin_users (user_id, role)
values ('PASTE-OWNER-USER-UUID-HERE', 'owner');
```

To add a manager, create their Auth user in the dashboard and run:

```sql
insert into public.admin_users (user_id, role)
values ('PASTE-MANAGER-USER-UUID-HERE', 'manager');
```

Do not share the Supabase service-role key with the browser or put it in a `NEXT_PUBLIC_` variable. This project uses only the anon/public key in the browser; RLS enforces permissions in the database.

## 4. Security checklist before going live

- Disable public sign-ups in Supabase Auth.
- Use unique, strong passwords and enable MFA for owner accounts where possible.
- Keep owner access limited. Give staff manager accounts only.
- Set Supabase Auth password policy and rate limits appropriately.
- Keep database backups enabled and test restoring them.
- Use HTTPS (Vercel provides it).
- Review Supabase Auth logs and database logs regularly.
- Do not expose service-role keys, database passwords, or secrets in source control.
- Only publish the customer URL/QR code; keep `/admin` known to authorized staff, but remember that hiding the URL is not security—the login and RLS policies are.
- Before launch, test with an anonymous browser: it must not be able to add, edit or delete products.
- Add a second owner only if there is a documented recovery need.

## 5. Deploy to Vercel

1. Push this folder to a private GitHub repository.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel project environment variables.
4. Deploy.
5. Test `/` and `/admin/login`.
6. Generate a QR code for the final public URL (root `/`) and print it for tables/counter.

## Notes

- The preview fallback menu is static seed data. It is not written into Supabase automatically. After the database is created, import the menu using the SQL seed file below.
- Admin activity auditing, item edit UI, category CRUD and a dedicated admin invite/recovery workflow are sensible next production enhancements. The database permissions in this starter are enforced, but this is not a substitute for a security review before a mall-wide public launch.
