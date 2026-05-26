# Deployment

## Netlify

Netlify is configured with `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback: enabled
- Static caching: enabled for `/images/*` and `/videos/*`

## Manus AI / Static Hosts

Use the standard Vite build output:

1. Run `npm run build`.
2. Upload the generated `dist` folder.
3. Use `index.html` as the entry file.

The site is currently using a Vimeo hero background. If a future host allows video uploads, place the optimized video at `public/videos/hero.mp4` and the site can be switched to a native video element for faster loading.