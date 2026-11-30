# GreenField

A plain React and Vite site based on GreenFieldPage.psd.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Run `npm run build` to produce the static site in `dist/`. Run
`npm run preview` to serve that build locally.

## Edit the site

- Add page content inside `.page__content` in `src/App.jsx`.
- Edit the palette, horizon, and panel layout in `src/styles.css`.
- Replace `src/assets/field.webp` to change the field illustration. Its
  bottom edge should blend into the solid grass color as the page grows.
- The four clouds share one transparent PSD export, `src/assets/cloud.webp`.
  Adjust their positions in the stylesheet.
