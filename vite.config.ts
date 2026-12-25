import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 等任意子路径部署均可用：资源全部走相对路径。
export default defineConfig({
  base: './',
  plugins: [react()],
});
