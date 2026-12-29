import { copyFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import routes from './src/doc/routes.mjs'

const __dirname = dirname('./')
const outDir = resolve(__dirname, 'dist/doc')

// One index.html per page: nginx answers 200 for these addresses and 404 for any other.
const routePages = () => ({
    name: 'vui-route-pages',
    apply: 'build',
    writeBundle () {
        routes.forEach((route) => {
            const dir = resolve(outDir, `.${route}`)
            mkdirSync(dir, { recursive: true })
            copyFileSync(resolve(outDir, 'index.html'), resolve(dir, 'index.html'))
        })
    }
})

export default defineConfig({
    build: {
        outDir,
        emptyOutDir: true
    },
    plugins: [
        vue(),
        routePages()
    ],
    publicDir: resolve(__dirname, 'public'),
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js'
        }
    },
    server: {
        port: 3001,
        watch: {
            usePolling: true
        }
    }
})
