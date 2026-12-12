import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server : {
    proxy :{
      '/api' : {
        // dev uses the local backend; production goes through the vercel.json rewrite to Render
        target : "http://localhost:4000"
      }
    }
  }
})
