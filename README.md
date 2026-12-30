# Davila Zonko, portfolio

A React and TypeScript site built with Vite. It has three pages: the public site at `/`, its French version at `/fr/` and a content editor at `/admin/`.

## Run it

You need Node.js 22 or newer.

```
npm install
npm run dev
```

`npm run build` type-checks the code and writes the finished site to `dist/`.

## Change the content

All text, links and lists live in `src/content.json`. The French text is in `src/content.fr.json`, matched by `id`, and the labels of both languages are in `src/i18n.ts`. Anything without a translation shows in English. Pictures live in `public/`.

You can edit the file directly, or use the editor:

1. Open `/admin/` and log in. The starting password is `ChangeMe123!`. Change it by following the note at the top of `src/admin/auth.ts`.
2. Make your edits. They are saved only in your own browser, so visitors do not see them yet.
3. Go to **Publish and backup** and download `content.json`.
4. Replace `src/content.json` with it, commit and push.

Backups made with the old version of the site can be restored from the same page.

The password runs in the browser, so it keeps casual visitors out of the editor but does not protect secrets. There are none to protect: the editor cannot change the live site.

## Hosting

`vercel.json` holds the Vercel settings. When the repository is connected to a Vercel project, every push to `main` publishes the site and every other branch gets a preview link.

## Where things are

| Path | What it is |
| --- | --- |
| `src/App.tsx` | The public page |
| `src/components/` | The LED sign, project boxes and certificates |
| `src/signPrograms.ts` | What the LED sign can show |
| `src/styles.css` | Colours, type and layout, for day and night |
| `src/admin/` | The editor |
| `src/store.ts` | Loads the published content and any draft in this browser |
