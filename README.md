[이주호 포트폴리오](https://scott0318.github.io/profile/)

## Local development

```sh
npm ci
npm run dev
```

Open [Profile](http://localhost:5173/) or [Gallery](http://localhost:5173/gallery.html).

## GitHub Pages

GitHub Pages publishes the static files directly from the repository root on `main`. Keep page and media URLs relative so they resolve under `/profile/`. Vite is the local development server.

## Gallery data

After editing `data/gallery.json`, refresh the data used when opening `gallery.html` directly.

```sh
{
  printf '// Generated from data/gallery.json. See README.md.\nwindow.localGalleryData = '
  sed '$s/$/;/' data/gallery.json
} > data/gallery-local.js
```
