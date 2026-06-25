# Alexander Bang — Porteføljesite

Personlig porteføljehjemmeside bygget med **Next.js 15 (App Router)**, **Tailwind CSS** og **TypeScript**.

## Kom godt i gang

```bash
# Installer afhængigheder
npm install

# Kør i udviklingstilstand (http://localhost:3000)
npm run dev

# Byg til produktion
npm run build
npm start
```

## Projektstruktur

```
src/
├── app/
│   ├── layout.tsx          # Root layout — metadata, fonte, JSON-LD
│   ├── page.tsx            # Samler alle sektioner
│   ├── globals.css         # Base styles og CSS-variabler
│   └── api/
│       └── contact/
│           └── route.ts    # POST /api/contact — kontaktformular
└── components/
    ├── Nav.tsx             # Navigationsmenu
    ├── Hero.tsx            # Forside / landing
    ├── About.tsx           # Om mig
    ├── Skills.tsx          # Kompetencer / tech stack
    ├── Projects.tsx        # Projekter (editorial index)
    ├── Experience.tsx      # Erfaring & uddannelse
    ├── Contact.tsx         # Kontaktformular
    ├── Footer.tsx          # Footer
    └── ScrollObserver.tsx  # IntersectionObserver for fade-in
```

## Hvad skal tilpasses inden launch

| Hvad | Fil | Ændring |
|------|-----|---------|
| Projektbilleder | `src/components/Projects.tsx` | Udskift `picsum.photos`-URL'erne |
| Profilbillede | `src/components/About.tsx` | Udskift `picsum.photos`-URL'en |
| CV-fil | `public/cv-alexander-bang.pdf` | Læg din PDF her |
| GitHub-brugernavn | `Projects.tsx`, `Footer.tsx`, `Contact.tsx` | Erstat placeholder-URL'erne |
| LinkedIn-URL | `Footer.tsx`, `Contact.tsx` | Opdater profil-URL |
| Domæne | `layout.tsx`, `sitemap.xml`, `robots.txt` | Erstat `alexanderbang.dk` |
| OG-billede | `public/og-image.jpg` | Tilføj 1200×630 px thumbnail |
| Favicon | `src/app/favicon.ico` | Erstat med dit ikon |

## Kontaktformular — tilslut email

`/api/contact/route.ts` validerer og logger beskeden. For rigtige emails med Resend:

```bash
npm install resend
```

Tilføj i `route.ts` (udskift `console.log`):

```typescript
import { Resend } from 'resend'
const resend = new Resend(process.env.RESEND_API_KEY)
await resend.emails.send({
  from: 'portfolio@ditdomaene.dk',
  to: 'alexanderbang22@gmail.com',
  subject: `Ny besked fra ${name}`,
  text: `Fra: ${name} <${email}>\n\n${message}`,
})
```

Tilføj `RESEND_API_KEY=re_...` til `.env.local`.

## Design

- **Skrifttyper:** Fraunces (display) + DM Sans (brødtekst) — Google Fonts
- **Farver:** Cream `#F5F2EC` · Nærsort `#1C1B18` · Terracotta `#C85C2D`
- **Animationer:** Fade-up via IntersectionObserver — ingen tredjeparts biblioteker
