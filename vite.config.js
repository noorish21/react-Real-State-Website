import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: "/react-Real-State-Website/"   // 👈 এইটা ঠিক আছে কি repo নামের সাথে মিলছে
})
