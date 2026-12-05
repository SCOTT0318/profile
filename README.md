 https://scott0318.github.io/profile/

After editing `data/gallery.json`, refresh the data used when opening `gallery.html` directly.

```sh
{
  printf '// Generated from data/gallery.json. See README.md.\nwindow.localGalleryData = '
  sed '$s/$/;/' data/gallery.json
} > data/gallery-local.js
```
