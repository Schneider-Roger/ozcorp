import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: fileURLToPath(new URL('./web/', import.meta.url)),
  envDir: fileURLToPath(new URL('./', import.meta.url)),
  plugins: [react()],
  base: './',
  build: {
    outDir: fileURLToPath(new URL('./dist/', import.meta.url)),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        inicio: fileURLToPath(new URL('./web/index.html', import.meta.url)),
        servicos: fileURLToPath(new URL('./web/servicos/index.html', import.meta.url)),
        sobre: fileURLToPath(new URL('./web/sobre/index.html', import.meta.url)),
        projetos: fileURLToPath(new URL('./web/projetos/index.html', import.meta.url)),
        contato: fileURLToPath(new URL('./web/contato/index.html', import.meta.url)),
        modeloSite: fileURLToPath(new URL('./web/projetos/modelo-site/index.html', import.meta.url)),
        modeloSistema: fileURLToPath(new URL('./web/projetos/modelo-sistema/index.html', import.meta.url)),
      },
    },
  },
});
