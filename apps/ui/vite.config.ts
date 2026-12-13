import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// A pull request's preview (.github/workflows/pr-preview.yml) is built into a
// folder of GitHub Pages, which PREVIEW_BASE names (/cyberstars/pr-preview/pr-12/)
const previewBase = process.env.PREVIEW_BASE;

// GitHub Pages answers an address it has no file for with the site's one
// 404.html (.github/preview/404.html), which keeps the address and opens the
// preview's own page. Before anything else reads it, the page puts the address
// back, so the router opens it. Search engines are kept out of previews.
function previewPage(): Plugin {
  return {
    name: 'cyberstars-preview-page',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { name: 'robots', content: 'noindex' }, injectTo: 'head' },
      {
        tag: 'script',
        children: `try{var p=sessionStorage.getItem('cyberstars.preview.path');if(p){sessionStorage.removeItem('cyberstars.preview.path');if(p.indexOf(${JSON.stringify(previewBase)})===0)history.replaceState(null,'',p)}}catch(e){}`,
        injectTo: 'head-prepend',
      },
    ],
  };
}

export default defineConfig({
  base: previewBase ?? '/',
  plugins: [react(), tailwindcss(), ...(previewBase ? [previewPage()] : [])],
  // The .env lives at the repo root, where the server reads it too
  envDir: '../..',
  server: {
    port: 5173,
    // Vite's own CORS answers every preflight itself, before the proxy, and
    // turns away a web lesson's preview (origin null): the practice API's
    // POST must reach the API's own answer, as it does in production (CYB-115)
    cors: false,
    proxy: {
      '/api': 'http://localhost:5000',
      '/auth': 'http://localhost:5000',
      '/ws': { target: 'ws://localhost:5000', ws: true },
    },
  },
});
