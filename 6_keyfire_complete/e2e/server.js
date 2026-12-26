import { createServer } from 'vite'

/** Starts the shop for the tests, and returns what stops it again. */
export default async function startShop() {
  // A made-up database: nothing can reach the real one, even without .env.local.
  process.env.VITE_SUPABASE_URL = 'https://database.invalid'
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = 'made-up-key'

  const server = await createServer({
    // Port 0 means any free port: npm run dev and other worktrees keep theirs.
    server: { host: '127.0.0.1', port: 0 },
    // Its own cache, so that a running npm run dev is not disturbed.
    cacheDir: 'node_modules/.vite-e2e',
  })
  await server.listen()
  process.env.SHOP_URL = server.resolvedUrls.local[0]
  return () => server.close()
}
