import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Для нового репозитория REACT_KR4
const base = process.env.NODE_ENV === 'production' ? '/REACT_KR4/' : '/';

export default defineConfig({
  base,
  plugins: [react()],
});

