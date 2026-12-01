import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // The old site installed a service worker that caches pages. This ships a
    // replacement that unregisters itself, so returning visitors get the new site.
    // Safe to remove this plugin a few months after launch.
    VitePWA({ selfDestroying: true, injectRegister: false, manifest: false }),
  ],
});
