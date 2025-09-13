// vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: [
      'bf5e5c621e3.ngrok-free.app' // 👈 Thêm domain ngrok của bạn vào đây
    ]
  }
});
