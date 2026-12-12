import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  // Lazy SHA-224 needs an extra export from the password page's SHA-256 module.
  // Prebundle both together so navigating to Hash never changes that module.
  optimizeDeps: {
    include: [
      'crypto-js/sha1.js',
      'crypto-js/sha224.js',
      'crypto-js/sha256.js',
      'crypto-js/sha512.js'
    ]
  },
  server: { port: 15173 }
})
