import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // Two pages: the shop and the owner's page.
    rolldownOptions: { input: ['index.html', 'owner.html'] },
  },
})
