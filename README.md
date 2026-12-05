[이주호 포트폴리오](https://scott0318.github.io/profile/)

## Local preview

```sh
npm ci
npm run dev
```

Open [Profile](http://localhost:5173/) or [Gallery](http://localhost:5173/gallery.html).

## Deployment

GitHub Pages serves the repository root from `main`.

To connect the repository to Vercel, import `SCOTT0318/profile` and select the Vite framework preset. Use `main` as the production branch. The `npm run build` command creates both pages and their media in `dist`. Run `npm run preview` to check that build locally.

## Gallery data

After editing `data/gallery.json`, refresh the data used when opening `gallery.html` directly.

```sh
{
  printf '// Generated from data/gallery.json. See README.md.\nwindow.localGalleryData = '
  sed '$s/$/;/' data/gallery.json
} > data/gallery-local.js
```
