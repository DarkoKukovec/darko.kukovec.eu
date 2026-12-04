import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: served under /<repo>/, which equals the CNAME root.
// The custom domain (darko.kukovec.eu) is the site root, so base stays '/'.
export default defineConfig({
  site: 'https://darko.kukovec.eu',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    // Keep the unlisted pages out of the sitemap; robots.txt also disallows them.
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !['/lab', '/hass', '/projects', '/travel'].some(
          (p) => path === p || path.startsWith(`${p}/`),
        );
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
