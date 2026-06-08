import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      allow: [
        // Allow serving files from the project root
        './',
        // Allow serving generated images from the artifact directory
        '/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88'
      ]
    }
  }
})
