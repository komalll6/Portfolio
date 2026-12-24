# Komal Kalra — Portfolio

A responsive personal portfolio built with HTML5, Tailwind CSS utilities, custom CSS and vanilla JavaScript.

## Run locally

This is a static website. You can open `index.html` directly in your browser, or use a local server:

```bash
npx serve .
```

## Customize

1. Open `js/script.js` and add your email, LinkedIn and project URLs in the `LINKS` object.
2. Update any personal details or project descriptions in `index.html`.
3. Replace the illustrative project preview panels with real screenshots if you have them.

## Tailwind CSS

The current design uses the included compiled stylesheet at `css/tailwind.css` plus custom styles in `css/style.css`. The source input is in `src/input.css`. If you change Tailwind utility classes, rebuild the stylesheet using the Tailwind CLI configured in `package.json`.

## Deploy to Netlify

Drag the `portfolio` folder (the folder containing `index.html`) into Netlify's manual deploy area, or connect the folder to a Git repository. No build command is required for the current static version. Publish directory: `.`.

The contact section currently links to email/social profiles; add your real contact links before publishing.
