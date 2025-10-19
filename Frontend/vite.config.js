import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import daisyui from 'daisyui'

// https://vite.dev/config/
export default defineConfig({
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode:"class",
  theme:{
     extend:{}
  },
  plugins: [
    react(),
    tailwindcss({
      plugins: [daisyui] // 👈 add DaisyUI here
    }),
  ],
 
})
