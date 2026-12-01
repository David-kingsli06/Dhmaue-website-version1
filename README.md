# Design Haus Medy website

Next.js, Tailwind CSS and TypeScript.

    npm run dev      # http://localhost:3000
    npm run build
    npm start

- Projects and articles: `src/data/*.json`
- Services, team, clients, offices, email: `src/lib/site.ts`
- Colors, type, CSS motion: `src/app/globals.css`
- Home page scroll motion (GSAP, ScrollTrigger, Lenis): `src/components/home/experience.tsx`; cursor ring: `cursor.tsx`; sideways project section: `showcase.ts`
- Redirects from the old site's URLs: `next.config.ts`
- `NEXT_PUBLIC_SITE_URL` sets the public address (default `https://dhmuae.com`)
