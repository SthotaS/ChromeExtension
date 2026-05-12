import fs from 'fs'
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function copyExtensionManifest() {
  return {
    name: 'copy-extension-manifest',
    closeBundle() {
      const manifestPath = path.resolve(__dirname, 'manifest.json')
      const distManifestPath = path.resolve(__dirname, 'dist/manifest.json')
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))

      manifest.chrome_url_overrides = {
        ...manifest.chrome_url_overrides,
        newtab: 'src/newtab/index.html',
      }

      manifest.background = {
        ...manifest.background,
        service_worker: 'src/background/serviceWorker.js',
      }

      manifest.action = {
        ...manifest.action,
        default_popup: 'src/newtab/index.html',
      }

      fs.mkdirSync(path.dirname(distManifestPath), { recursive: true })
      fs.writeFileSync(distManifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), copyExtensionManifest()],
  build: {
    target: 'ES2020',
    outDir: 'dist',
    rollupOptions: {
      input: {
        newtab: path.resolve(__dirname, 'src/newtab/index.html'),
        blocked: path.resolve(__dirname, 'src/blocked/index.html'),
        background: path.resolve(__dirname, 'src/background/serviceWorker.ts'),
      },
      output: {
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === 'background') {
            return 'src/background/serviceWorker.js'
          }

          return '[name]/[name].js'
        },
        chunkFileNames: 'chunks/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
    sourcemap: false,
    minify: 'esbuild',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
