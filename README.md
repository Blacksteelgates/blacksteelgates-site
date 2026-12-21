# Starter Package website template

This is the "Online & Professional" ($500) starter package site. Each new client gets a copy of this folder; only `site.config.js`, the `img` folder and the page titles change.

What it includes:

| Package item | Where it lives |
|---|---|
| Branded, mobile-ready website (Home, Services, Gallery, Contact) | `index.html`, `services.html`, `gallery.html`, `contact.html`, built from `site.config.js` |
| Contact form that captures leads | Contact page form, sent to `api/lead.js` |
| Client logbook that tracks every lead | Supabase table `leads` + private page `/logbook` |
| Email notification on every lead | `api/lead.js` sends through Resend |
| Free hosting | Vercel Hobby, deployed from GitHub |
| Keeps the free database awake | `api/keepalive.js`, run daily by `vercel.json` |
| Digital business card (add-on) | `card/` folder, served at `/card` |

Free-tier limits to know: Resend free sends 100 emails a day and 3,000 a month. Supabase free pauses after about a week without activity; the daily keep-awake job prevents that. Vercel staff consider a business site commercial use, which the Hobby plan is not meant for (Lissa chose Hobby knowingly, Dec 2026).

---

## A. Make the copy for a new client

1. Copy this whole folder.
2. Put the client's photos in `img/` as `.jpg` (about 1400 px on the long side). Add `logo-full.jpg`, `monogram.png` (small square mark for the header) and an image for the "Where we work" band.
3. Edit `site.config.js`: name, owner, phone, email, hours, areas, socials, colors, font, all text, services, gallery list and form choices.
4. In each of the four `.html` files, change the `<title>` and `<meta name="description">` text in the head (search engines read these).
5. Replace or remove the `card/` folder (the business card add-on).

## B. Accounts (sign up with your email during the build; hand over at the end)

Create these free accounts, in this order:

1. **GitHub** (github.com): create a private repository, for example `blacksteelgates-site`, and upload the folder's files.
2. **Supabase** (supabase.com): new project on the Free plan. Pick a region near the client (West US for California). Save the database password somewhere safe.
3. **Resend** (resend.com): free account.
4. **Vercel** (vercel.com): Hobby account, signed in with GitHub.

## C. Supabase (the lead logbook)

1. SQL Editor > New query > paste all of `supabase/schema.sql` > Run.
2. Run this too, with the client's logbook email in lowercase:
   `insert into public.logbook_owners (email) values ('client@example.com');`
3. Authentication > Users > Add user > Create new user: the same email and a temporary password. Tick "Auto confirm user".
4. Authentication > Sign In / Providers: turn **off** "Allow new users to sign up".
5. Authentication > URL Configuration: Site URL `https://DOMAIN`, and add `https://DOMAIN/logbook` under Redirect URLs (for password resets).
6. Project Settings > API Keys: copy the **Project URL**, the **publishable (or anon) key** and the **secret (or service_role) key**.
7. Put the Project URL and publishable key into `site.config.js` (`supabaseUrl`, `supabaseAnonKey`). These two are safe to be public. **Never put the secret key in any file.**

## D. Resend (lead emails)

1. Domains > Add domain > the client's domain.
2. Resend shows several DNS records (they go on a `send` subdomain and a `resend._domainkey` record). Add each one in Namecheap > Domain List > Manage > Advanced DNS. They don't affect the website or email forwarding.
3. Wait for "Verified", then API Keys > Create API key (Sending access). Copy it.
4. Back in Supabase > Authentication > Emails > SMTP Settings, turn on custom SMTP so password-reset emails reach the client (Supabase's built-in mailer only emails project team members): host `smtp.resend.com`, port `465`, username `resend`, password = a Resend API key, sender `no-reply@DOMAIN`.

## E. Vercel (hosting)

1. Add New > Project > import the GitHub repository. Framework preset: Other. No build command.
2. Settings > Environment Variables (all environments):

| Name | Value |
|---|---|
| `SUPABASE_URL` | Supabase Project URL |
| `SUPABASE_SECRET_KEY` | Supabase secret / service_role key |
| `RESEND_API_KEY` | Resend API key |
| `LEAD_TO` | where lead emails go, e.g. `jorgemanube@hotmail.com` |
| `LEAD_FROM` | e.g. `Black Steel Gates Website <leads@blacksteelgates.com>` |
| `LOGBOOK_URL` | `https://DOMAIN/logbook` |
| `CRON_SECRET` | any random 20+ character string |

3. Redeploy so the variables take effect.
4. Settings > Domains > add `DOMAIN` and `www.DOMAIN`. Vercel shows the exact DNS records; add them in Namecheap Advanced DNS (usually an A record for `@` and a CNAME for `www`). Remove Namecheap's default parking records for `@` and `www`.

## F. Test before launch

1. Open `https://DOMAIN/contact`, send a test request with your own phone/email.
2. Check the lead email arrives at `LEAD_TO` (check junk the first time and mark "Not junk").
3. Open `https://DOMAIN/logbook`, sign in, change the test lead's status, save, then delete the test row in Supabase > Table Editor.
4. Vercel > project > Settings > Cron Jobs / Schedules: confirm `keep-supabase-awake` is listed; run it once.
5. Check `/card`, every page on a phone, and the Call / Text buttons.

## G. Domain email (forwarding)

Namecheap > Domain List > Manage > Advanced DNS > Mail Settings: **Email Forwarding**. Then Domain tab > Redirect Email: `info` → client's inbox. Replies still go out from the client's own address.

## H. Hand over to the client

1. **GitHub:** repository Settings > Transfer ownership to the client's GitHub account (or change the account's email to theirs).
2. **Vercel:** add the client's email to the account and make it primary (Account Settings > Authentication / Emails), then remove yours. Or transfer the project to their own Hobby account.
3. **Supabase:** invite the client to the organization as Owner, then leave it. Or change the account email.
4. **Resend:** change the account email to the client's.
5. **Logbook:** tell the client to sign in at `/logbook` and change the temporary password with "Forgot password?".
6. Give the client the setup guide and a list of every account, its login email and what it does.
7. 14-day fix window starts at launch.
