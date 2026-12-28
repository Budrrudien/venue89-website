# The Venue 89 — Catering Website & Gallery

> **Project Status: Work in Progress**  
> This website is actively being built and refined for real-world use for a catering business, **The Venue 89**. While the core gallery, admin dashboard, and database security are live and functional, the design, business details, and final photography are still being updated before full launch[cite: 1, 3].

## About the Project

**The Venue 89** is a web application built for a friend's catering business. It serves as a public showcase and photo gallery for potential clients, paired with a private, database-backed admin page where the business owner can log in to upload and delete photos without editing any code.

* **Live Preview:** [https://venue-89.netlify.app](https://venue-89.netlify.app)[cite: 3]
* **Admin Login:** `https://venue-89.netlify.app/admin.html`[cite: 3]

*(Note: Some sections currently use placeholder photography and contact details while real business assets are being collected.)*

---

## Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend & Storage:** Supabase (PostgreSQL, Auth, Storage)
* **Hosting:** Netlify (with automatic HTTPS and custom security headers)[cite: 1, 2]

---

## Security Features

Because this is intended to run in the real world, the backend and frontend are configured with multiple layers of protection:

* **Row Level Security (RLS):** Visitors can only view photos[cite: 1]. Only the user account explicitly registered in `public.admins` can upload or delete photos—enforced directly by the database even if someone tampers with the page[cite: 1].
* **No Public Sign-Ups:** Public account registration is turned off; admin accounts are created manually[cite: 1].
* **Upload Restrictions:** The admin panel and storage rules limit uploads to JPG, PNG, and WebP images up to 5 MB[cite: 1].
* **Browser Protections:** A `_headers` file enforces a Content Security Policy (CSP) to restrict where the site can load code from[cite: 1].
* **Safe Keys Only:** The frontend (`config.js`) uses only Supabase's public publishable key (`sb_publishable_...`), never the secret key[cite: 1].

---

## Setup Guide

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor**, paste the contents of `setup.sql`, and click **Run**.
3. Go to **Authentication > Sign In / Providers** and turn **OFF** *"Allow new users to sign up"*.
4. Go to **Authentication > Users > Add user**, create the owner's account with a long, unique password, and copy the **User ID**.
5. In the **SQL Editor**, run:
   ```sql
   insert into public.admins values ('PASTE-USER-ID');
