import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(() => {
  const isGitHubPages =
    process.env.GITHUB_PAGES === 'true' || process.env.GITHUB_PAGES === '1'

  return {
    base: isGitHubPages ? '/uniPortal/' : '/',
    plugins: [react()],
  }
})
