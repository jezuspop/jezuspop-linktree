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
- Bake the sticker outline before uploading so phones don’t have to draw it while scrolling: `python3 tools/bake-sticker.py images/merch/item-front.webp images/merch/item-sticker.webp` (Pillow required). Keep the unoutlined front for the detail panel.
- For the Artwork view, export a separate copy, usually 900–1,100 px on the long edge. Prefer WebP with transparency if needed. Aim for 250 KB or less, and go smaller where the artwork stays crisp. Make an exception only after checking fine lettering and transparent edges at phone width.
- Verify the exported dimensions and file size before staging. Open both Front and Artwork at phone width, check that the colors and artwork match the product, and click through to the exact Printful listing. Keep the full-resolution print master untouched.
- Update the product card, its starting price, and its artwork path in `merch.html` when adding or replacing a listing.

## License

© 2026 Jezuspop
