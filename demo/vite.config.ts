import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [path.resolve(__dirname, '..', 'babel-plugin-source-attr.cjs')],
      },
    }),
  ],
  root: __dirname,
})
