## Portfolio Website

Portfolio modern dengan stack:

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis smooth scroll
- API contact form via SMTP (Nodemailer)

Live website: https://porto-main.vercel.app  
Repository: https://github.com/scotia03/porto-main

## Menjalankan Project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Konfigurasi Contact Form

1. Copy template environment:

```bash
cp .env.example .env.local
```

2. Isi variabel SMTP di `.env.local`:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

3. Restart development server setelah update env.

Endpoint yang dipakai form: `POST /api/contact` di `src/app/api/contact/route.ts`.

## Struktur Penting

- `src/app/page.tsx` untuk komposisi section
- `src/components/sections/*` untuk section halaman
- `src/lib/data.ts` untuk data profil, skill, project, link sosial
- `src/providers/SmoothScrollProvider.tsx` untuk Lenis global

## Build dan Lint

```bash
npm run lint
npm run build
```
