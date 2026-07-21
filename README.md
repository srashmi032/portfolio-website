# Portfolio Website

A vintage/historical-game-styled portfolio site — parchment textures, wax
seals, quest logs, stat bars. No build step, no dependencies.

## Editing your content

Open [`js/content.js`](js/content.js) and change the values in the
`siteContent` object — name, bio, skills, projects ("quests"), timeline
("chronicle"), and contact info. Save the file and reload the page; nothing
else needs to change.

## Viewing it locally

Just open `index.html` directly in a browser, or run a local server from
this folder:

```
python3 -m http.server 5173
```

then visit `http://localhost:5173`.

## Deploying

It's static HTML/CSS/JS, so it works on any static host: GitHub Pages,
Netlify, Vercel, Cloudflare Pages — just point the host at this folder.

## File map

- `index.html` — page structure (sections + empty containers)
- `css/style.css` — the vintage-game theme (colors, fonts, layout)
- `js/content.js` — **your editable content**
- `js/main.js` — renders `content.js` into the page; handles nav
  highlighting, scroll reveals, and animated stat bars. You shouldn't need
  to touch this to update content.
