# JEZUSPOP

A minimal, bold linktree-style personal website with a monochromatic black and white aesthetic.

## Features

- Single-page linktree design
- Bold typography and clean animations
- Fully responsive
- Black and white color scheme
- Smooth hover interactions

## Deployment

### GitHub Pages

1. Push this repository to GitHub
2. Go to Settings → Pages
3. Set Source to "Deploy from a branch"
4. Select `main` branch and `/ (root)` folder
5. Click Save

Your site will be live at `https://yourusername.github.io/repository-name/`

### Custom Domain

To use with jezuspop.com:

1. Add a `CNAME` file to the root directory containing `jezuspop.com`
2. Configure your DNS settings:
   - Add an A record pointing to GitHub Pages IPs:
     - 185.199.108.153
     - 185.199.109.153
     - 185.199.110.153
     - 185.199.111.153
   - Or add a CNAME record pointing to `yourusername.github.io`
3. Enable "Enforce HTTPS" in GitHub Pages settings

## Customization

Edit `index.html` to update:
- Tagline text
- Link destinations and labels
- Social media links
- Copyright year

## File Structure

```
jezuspop-site/
├── index.html       # Main website file
├── images/
│   └── logo.png     # Jezuspop logo
└── README.md        # This file
```

## Merch image rules

- Keep original print files (including 5,000 px artwork, layered files, and production exports) in the JezusPOP Apparel folder or Printful. Never commit those files, even temporarily: this repository and its Pages assets are public.
- Put only display copies in `images/merch/`. Use the actual Printful mockup for the garment, preferably transparent WebP. Start around 825 px on the long edge and aim for under 100 KB.
- Bake the sticker outline before uploading so phones don’t have to draw it while scrolling: `python3 tools/bake-sticker.py images/merch/item-front.webp images/merch/item-sticker.webp` (Pillow required). Verify garment color, artwork and legibility at phone width.
- The merch page is a small, curated carousel of shirt stickers, not the full catalog. Ask which designs to add or replace; keep hoodies and the rest of the catalog on Printful unless requested otherwise.
- In `merch.html`, add a `.shirt-slide` with the optimized sticker, the design name in `data-name`, the web-sized, watermarked close-up in `data-art`, the verified exact Printful product URL in `data-shop`, and descriptive image alt text. Add the matching dot button in the same order. No visible product titles or prices.
- Bake the repeating brand watermark into each close-up with `python3 tools/watermark-artwork.py /path/to/local-art.png images/merch/item-art-preview.webp`. Do not commit the unmarked artwork or use a removable CSS overlay.
- Keep the pink background fixed. One short horizontal swipe should advance exactly one shirt; vertical scrolling and pinch zoom should still work. Keep **View Artwork** (opens the current design in a slide-up panel) and one white **Shop on Printful** button with a black shadow below the carousel. Shop on Printful opens the selected shirt in a new tab. A separate View Store button at the bottom opens the full catalog in a new tab. Verify the swipe on an iPhone when available.

## License

© 2026 Jezuspop
