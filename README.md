Markdown
# The Venue 89 — Catering Website & Gallery

> **Work in Progress:** I'm building this website for a friend's catering business, **The Venue 89**, with the goal of launching it for real-world use. The gallery, admin login, and database security are already live and working, while the final design, real photography, and business details are still being updated.

## About the Project

**The Venue 89** is a public showcase and photo gallery for potential catering clients, paired with a private admin page where the owner can log in to upload and delete photos without touching any code.

- **Live Site:** [https://venue-89.netlify.app](https://venue-89.netlify.app)
- **Admin Login:** `https://venue-89.netlify.app/admin.html`

*(Some sections currently use placeholder images and contact info while the real assets are being put together.)*

---

## Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend & Storage:** Supabase (PostgreSQL, Auth, Storage)
* **Hosting:** Netlify (with automatic HTTPS and custom security headers)

---

## Security Features

Because this is intended to run in the real world, the backend and frontend are configured with multiple layers of protection:

* **Row Level Security (RLS):** Visitors can only view photos. Only the user account explicitly registered in `public.admins` can upload or delete photos—enforced directly by the database even if someone tampers with the page.
* **No Public Sign-Ups:** Public account registration is turned off; admin accounts are created manually.
* **Upload Restrictions:** The admin panel and storage rules limit uploads to JPG, PNG, and WebP images up to 5 MB.
* **Browser Protections:** A `_headers` file enforces a Content Security Policy (CSP) to restrict where the site can load code from.
* **Safe Keys Only:** The frontend (`config.js`) uses only Supabase's public publishable key (`sb_publishable_...`), never the secret key.

---


