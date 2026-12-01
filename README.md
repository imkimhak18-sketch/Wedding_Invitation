# Kimhong & Seavmey

A bilingual Vue invitation for the ceremonies on 18–19 December 2026 and the reception at 5:00 PM on Saturday, 19 December, Cambodia time.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
npm run build
```

The static build is written to `dist/`. Vite's `--base` option supports subdirectory hosting.

Set `SITE_URL` to the full public invitation URL when building for production so messaging apps receive an absolute URL for the link preview image. Netlify, Vercel, and Cloudflare Pages can supply a deployment URL automatically. For subdirectory hosting, include the directory in `SITE_URL` and use the matching Vite base.

## Guest invitations

Add a URL-encoded `guest` query parameter to show a guest's name on the cover, for example `?guest=Dara%20and%20family`. The Share button uses the general invitation URL.

## Wedding content and source assets

Edit Khmer ceremony wording and times in `src/wedding.js`. After comparing the text with the wedding invitation, enter the couple's Khmer names and update the formal wording there. Add telephone numbers to `wedding.contacts` after the family approves publication.

- Keep original invitation scans in `reference-assets/invitation/` and original photographs in `reference-assets/pre-wedding-originals/`. These directories are outside the static build.
- Add an approved web-ready crest to `public/images/logo/` and set `assets.crest` in `src/gallery.js`. The site has a monogram for use until the original crest is available.
- Decorative SVGs live in `public/images/decorations/`. Couple portraits live in `public/images/couple/`. Optimized gallery photographs live in the `traditional`, `romantic`, and `lifestyle` folders under `public/images/`.
- Save the approved recording of Shane Filan’s “Beautiful in White” as `src/music/beautiful-in-white-shane-filan.mp3` before building. The opening tap starts the track, and the navbar button pauses or resumes it. A different approved track can be placed in `public/music/` and configured through `assets.music` in `src/gallery.js`.
- Put the approved original venue map in `public/images/location/` and set `wedding.originalMap` to its path relative to `public/`.
- After confirming the exact school pin in Google Maps, use **Share → Embed a map** and set `wedding.mapEmbed` to the iframe's `src`. The existing `wedding.map` link is used for the Google Maps button.
