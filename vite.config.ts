import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // For a user/organization site served at https://<username>.github.io/,
  // the base path should be the root.
  base: '/',
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // Forsiden og hvert case er egne HTML-filer, slik at hvert case får sin egen
  // adresse (/prosjekter/<slug>/) med egen tittel og beskrivelse.
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        guidacle: path.resolve(__dirname, 'prosjekter/guidacle/index.html'),
        studentguiden: path.resolve(__dirname, 'prosjekter/studentguiden/index.html'),
        masteroppgave: path.resolve(__dirname, 'prosjekter/masteroppgave/index.html'),
        sustainedByVoices: path.resolve(__dirname, 'prosjekter/sustained-by-voices/index.html'),
        consultantServices: path.resolve(__dirname, 'prosjekter/consultant-services/index.html'),
        skoleinspeksjon: path.resolve(__dirname, 'prosjekter/skoleinspeksjon/index.html'),
      },
    },
  },
})
