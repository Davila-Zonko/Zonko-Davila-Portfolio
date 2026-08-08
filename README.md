# Grace Davila — Portfolio (Pure HTML/CSS/JS)

No server, no database, no install step. Open `index.html` in a browser and it works.
Content is edited through a password-gated dashboard at `/admin`, saved to the browser's
`localStorage`.

## Running it

Just open `index.html` — directly as a file, or via any static file server
(e.g. VS Code's "Live Server" extension, or `python3 -m http.server`).

## Editing content

Go to `admin/index.html` (there's also a small "admin ↗" link in the bottom-right corner
of the public site).

```
Password: ChangeMe123!
```

**Change this before sharing the site with anyone.** There's no password-reset flow —
to set a new one:
1. Open `admin/index.html` in your browser, open the browser console (F12 → Console).
2. Run: `await AdminAuth.hashPassword("your new password")` — it prints a long hex string.
3. Open `admin/auth.js`, find the line starting `const PASSWORD_HASH = ...`, and replace
   the value with what you just printed.

## ⚠ Important limitation: this device only

There is no backend, so there is no shared database. Everything you edit in the dashboard
is saved in **this browser's local storage** — it does not automatically appear for
visitors on other devices, or even in a different browser on your own computer.

To make your edits visible to real visitors, use the **Backup & Sync** tab in the
dashboard:

- **Download updated data.js** — this is the important one. It bakes your current edits
  into a new `data.js` file. Replace `assets/js/data.js` in your project folder with it,
  then re-upload/re-deploy the site (wherever you're hosting it). That becomes the new
  "factory default" every visitor sees.
- **Download backup (.json)** — a portable snapshot of everything, useful for moving
  your in-progress edits to a different browser/computer via **Import**, or just as a
  safety backup before making big changes.
- **Reset everything** — wipes local edits and restores the last published `data.js`.

A practical workflow: edit locally in the dashboard until it looks right, click
**Download updated data.js**, replace the file, redeploy. Repeat whenever you have new
content.

## What's editable

| Admin tab | Powers |
|---|---|
| **Site & About** | Hero heading/subtitle, your photo, the four About paragraphs, vitals strip, social links, contact email, stats strip |
| **Experience** | Add/edit/delete/reorder entries |
| **Skills** | Skill groups (cards) and the chips inside each |
| **Projects** | Title, description, image, GitHub link, tags |
| **Certifications** | Title, period, image |

Images are stored as embedded base64 data (not separate files), capped at 2MB each to
keep `localStorage` usage reasonable — browsers typically allow 5–10MB of `localStorage`
per site, so keep an eye on total image count if you're adding a lot of certificates.

## Security note

The admin login is a **UX convenience, not real security**. Since everything runs in the
browser with no server to enforce anything, someone comfortable with browser dev tools
could bypass the password screen entirely. Don't rely on it to protect anything sensitive
— it's there to stop casual visitors from poking at the editor, nothing more. If you need
real authentication and multi-device sync, the PHP + MySQL version built earlier is the
one to use instead.

## Folder structure

```
portfolio-static/
├── index.html              ← public site (shell — content injected by render.js)
├── admin/
│   ├── index.html           ← login + dashboard UI
│   ├── auth.js               ← password gate (SHA-256, client-side only)
│   └── app.js                 ← dashboard logic (CRUD, import/export)
└── assets/
    ├── css/style.css          ← public site design system
    ├── css/admin.css          ← dashboard design
    ├── js/data.js               ← factory-default content (edit this to "publish")
    ├── js/store.js               ← localStorage data layer
    ├── js/script.js               ← reveals, theme toggle, scan-line, count-up
    └── js/render.js                ← renders data.js/localStorage content into index.html
```
