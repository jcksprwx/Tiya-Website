# Tiya's Garden (`tiya.pages.dev`)

A unified, zero-build, animated hub for the Tiya open-source desktop software ecosystem:

- **Tiya Download Manager** — [tdm.itsmadhav.in](https://tdm.itsmadhav.in)
- **TiyaMusic** — [tiyamusic.itsmadhav.in](https://tiyamusic.itsmadhav.in)
- **TiyaTube** — [tiyatube.itsmadhav.in](https://tiyatube.itsmadhav.in)

## Adding a Future Project

Open [`projects.js`](projects.js) and append a new object to `window.TIYA_PROJECTS`:

```js
{
  id: "my-new-app",
  name: "TiyaNotes",
  shortName: "Notes",
  category: "Utilities",
  status: "Active",
  tagline: "Short punchy tagline.",
  description: "Concise description of what the app does.",
  website: "https://notes.itsmadhav.in",
  github: "https://github.com/jcksprwx/TiyaNotes",
  repo: "jcksprwx/TiyaNotes",
  accent: "#10b981",
  accent2: "#38bdf8",
  platforms: ["Windows", "Linux"],
  stack: ["Rust", "GPUI"],
  highlights: [
    "Feature one",
    "Feature two",
    "Feature three"
  ],
  icon: "play" // "download" | "music" | "play"
}
```

The card, category filter tab, footer link, and live GitHub stars / latest release tag will update automatically.

## Deploying to Cloudflare Pages (`tiya.pages.dev`)

1. Push this folder to a new GitHub repository (e.g., `jcksprwx/tiya-site`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repository.
3. Set:
   - **Project name**: `tiya` (gives `tiya.pages.dev`)
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/`
4. Click **Save and Deploy**.
