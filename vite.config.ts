import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        inicio: fileURLToPath(new URL('./index.html', import.meta.url)),
        servicos: fileURLToPath(new URL('./servicos/index.html', import.meta.url)),
        sobre: fileURLToPath(new URL('./sobre/index.html', import.meta.url)),
        projetos: fileURLToPath(new URL('./projetos/index.html', import.meta.url)),
        contato: fileURLToPath(new URL('./contato/index.html', import.meta.url)),
        modeloSite: fileURLToPath(new URL('./projetos/modelo-site/index.html', import.meta.url)),
        modeloSistema: fileURLToPath(new URL('./projetos/modelo-sistema/index.html', import.meta.url)),
      },
    },
  },
});
