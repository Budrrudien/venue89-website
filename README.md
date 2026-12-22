# The Venue 89 gallery: setup

1. Create a free project at supabase.com.
2. SQL Editor: paste all of `setup.sql` and click Run.
3. Authentication > Sign In / Providers: turn OFF "Allow new users to sign up".
4. Authentication > Users > Add user: your friend's email and a long, unique password. Copy the user's ID.
5. SQL Editor, with that ID: `insert into public.admins values ('PASTE-USER-ID');`
6. Copy the project URL and **publishable** key into `config.js`.
7. Drag this whole folder onto app.netlify.com/drop, then claim the site with a free account. HTTPS is automatic.
8. Visit `/admin.html`, sign in and upload a photo.

## Check the security
- Open `/admin.html` in a private window: you should only see the sign-in form.
- In Supabase, open Advisors > Security and fix anything it flags.

## Keep it safe
- Turn on two-factor login for Supabase, Netlify and the email accounts.
- Never put the secret (`sb_secret_...`) key in any file.
- Only upload photos you have permission to show, especially of guests.
- Free Supabase projects can pause after about a week of inactivity; restore from the dashboard.
