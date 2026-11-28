# Apex Nail Studio

Co-branded **COTGI** nail salon demo platform — gallery-first booking, add-on upsells, and nail station rentals with shareable `/demo/<slug>` URLs for local outreach.

Sister vertical to [apex-hair-salon](https://github.com/selaho/apex-hair-salon) and [apex-barber-club](https://github.com/selaho/apex-barber-club).

## Live demos

| Salon | Path |
| --- | --- |
| The Nail Bar Buckhead | `/demo/the-nail-bar-buckhead` |
| Apex Nail Studio (reference) | `/demo/apex` |

Hub: `/`  
Catalog API: `/api/demo-catalog`

## Highlights for sales pitches

1. **Masonry nail art gallery** — hover reveals artist + starting price  
2. **Booking with add-ons** — base service → art/chrome/French → technician → time  
3. **Tier 4/5 station rentals** — independent nail artist portal  

## Stack

- Next.js (App Router) + React + TypeScript + Tailwind  
- Tenant brand packs in `src/tenants/`  
- Theme via CSS variables (blush / champagne gold luxury palette)  
- Playfair Display + Inter  

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000/demo/apex](http://localhost:3000/demo/apex).

## Vertical registry (Local Prospecting)

| Vertical | Base URL | Path | Catalog |
| --- | --- | --- | --- |
| `nail_salon` | `https://apex-nail-studio.vercel.app` | `/demo/{slug}` | `/api/demo-catalog` |
