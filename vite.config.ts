import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function localContactApiPlugin(): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '')
      for (const key of [
        'CONTACT_TO_EMAIL',
        'GMAIL_USER',
        'GMAIL_APP_PASSWORD',
        'RESEND_API_KEY',
        'RESEND_FROM_EMAIL',
        'WEB3FORMS_ACCESS_KEY',
      ]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key]
        }
      }

      server.middlewares.use('/api/contact', async (req, res) => {
        const mod = await import('./api/contact.js')
        const handler = mod.default

        const expressLikeRes = {
          statusCode: 200,
          setHeader(name: string, value: string) {
            res.setHeader(name, value)
          },
          status(code: number) {
            res.statusCode = code
            return this
          },
          json(payload: unknown) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(payload))
            return this
          },
        }

        await handler(req, expressLikeRes)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localContactApiPlugin()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['motion', 'gsap', 'lenis'],
          'router-vendor': ['react-router-dom'],
        },
      },
    },
  },
})
