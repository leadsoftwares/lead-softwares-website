# Lead Softwares website

Next.js (App Router), TypeScript, and Tailwind CSS v4. Animations use GSAP, Motion, and Lenis.

```bash
npm install
npm run dev
```

Other commands: `npm run build`, `npm run lint`, `npm run typecheck`.

## Where things are

- `data/` holds all site content: projects, services, FAQs, testimonials, contact details.
- `app/` holds one folder per page.
- `components/home/`, `components/forms/`, and `components/motion/` hold sections, forms, and shared animations.
- `app/globals.css` holds the colors, type sizes, and shapes.

To add a project, add an entry to `data/projects.ts` a 3:2 image to `public/work/web/`,
and a phone version to `public/work/phone/`.

## Forms

The contact, consultation, and career forms post to the backend at `/api/v1/`. Set `NEXT_PUBLIC_API_URL` to its
address, for example in `.env.local`. If a request fails, visitors are offered an email link with their message filled in.
