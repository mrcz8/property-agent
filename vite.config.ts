import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
    plugins: [vue()],
    root: './src/client',
    server: {
        port: 5173,
        proxy: {
        '/api': {
            target: 'http://localhost:3000',
            changeOrigin: true
        }
        }
    },
    build: {
        outDir: '../../dist/client'
    },
    resolve: {
        alias: {
        '@': path.resolve(__dirname, './src/client')
        }
    }
})
