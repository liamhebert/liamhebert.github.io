import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Change 'repo-name' to your actual GitHub repository name if not at the root domain
  // e.g. base: '/my-cv-repo/'
  base: './', 
})