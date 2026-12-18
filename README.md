# Fikadu — Graphic Design Portfolio

A responsive React and TypeScript portfolio for a graphic designer and creative visual designer.

## Run locally

```powershell
npm install
npm run dev
```

Build and preview:

```powershell
npm run build
npm run preview
```

## Personal information

Edit `src/data/site.ts` for the name, email, WhatsApp number, social URLs, portrait path, and deployed public URL.
Leave fields empty until real information is available. Empty contact details are not displayed as working links.

## Add portfolio projects

1. Place optimized WebP or AVIF artwork in `public/projects/`.
2. Edit `src/data/projects.ts`.
3. Set `placeholder` to `false`.
4. Replace the title, summary, description, objective, concept, palette, typography, tools, and image fields.
5. Add gallery image paths only for real presentation assets.
6. Use a real client name only when authorized. Otherwise keep the project labeled as self-initiated.

Unfinished artwork remains explicitly labeled as pending or as a reserved study.

## Contact form

The form validates locally. Choose one delivery method:

- Add `email` in `src/data/site.ts` to prepare a message in the user's email app.
- Create a Formspree form and set `VITE_FORMSPREE_ID` in a local `.env` file:

```text
VITE_FORMSPREE_ID=your_form_id
```

For Vercel, add `VITE_FORMSPREE_ID` in the project environment settings.

## Deploy

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Vercel detects Vite; use `npm run build` and `dist`.
4. Add the contact-form environment variable if applicable.
5. Set `site.url` in `src/data/site.ts` to the public domain.
6. Add the custom domain in Vercel and configure DNS with the domain provider.
