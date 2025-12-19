import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
    plugins: [react(), tailwindcss()],
    base: '/2400010076_Tekweb8/',
    server: {
        port: 3000,  // Ganti ke port 3000
        host: true,   // Allow network access
        open: true    // Auto open browser
    }
})