import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        environment: 'jsdom',  // Esto habilita document, window, etc.
        globals: true,          // Permite usar describe/it/expect sin importarlos
        setupFiles: './vitest.setup.js', // opcional para imports globales
    },
})
