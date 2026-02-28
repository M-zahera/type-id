import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),      // This handles the "React is not defined" error
    tailwindcss(), // This handles your Tailwind v4 styles
  ],
})