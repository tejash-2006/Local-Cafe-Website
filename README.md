# LOLO Café — Jhunsi, Prayagraj

Single-page editorial website for **LOLO Café** built with React, Vite, Tailwind CSS, Lucide Icons, and Motion.

## Updating Business Details, Reviews & Media

All copy, business metadata, hours, links, sample testimonials, and media items live in one file:

- `src/config/cafeConfig.ts`

### Updating Business Details
Edit `CAFE_CONFIG.location`, `CAFE_CONFIG.hours`, or `CAFE_CONFIG.contact` inside `src/config/cafeConfig.ts` to update the address, Google Maps links, phone number, WhatsApp URL, or Instagram handle.

### Adding or Swapping Photos & Videos
1. Place new optimized images (`.webp`, `.jpg`, or `.png`) in `src/assets/lolo/photos/`.
2. Place new web-ready `.mp4` clips in `src/assets/lolo/reels/` and poster frames in `src/assets/lolo/thumbs/`.
3. Update the corresponding `src` / `poster` paths in `CAFE_CONFIG.hero`, `CAFE_CONFIG.about`, `CAFE_CONFIG.experience.items`, or `CAFE_CONFIG.gallery.items`.

### Replacing Sample Testimonials
Replace the placeholder entries inside `CAFE_CONFIG.testimonials.items` with verified customer quotes from your Google Maps listing, and update `CAFE_CONFIG.testimonials.disclaimer` accordingly.

## Development & Deployment

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle (output in dist/)
npm run build
```

Deploy the generated `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, or Firebase Hosting).
