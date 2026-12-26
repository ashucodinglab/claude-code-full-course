import { expect, test } from '@playwright/test'

// Made-up orders, as the database would answer.
const order = (id, customer_name, email, status) => ({
  id,
  created_at: '2026-12-20T10:00:00Z',
  customer_name,
  email,
  light: 'Ember',
  case_color: 'Bone',
  amount: 1,
  total_cents: 18900,
  status,
})
const orders = [
  order(1003, 'Sam Demo', 'sam@example.com', 'new'),
  order(1002, 'Kim Sample', 'kim@example.org', 'packed'),
  order(1001, 'Alex Test', 'at@test.example', 'sent'),
]

const headers = { 'access-control-allow-origin': '*' }

test.beforeEach(async ({ page }) => {
  // A made-up saved login, so that no password is needed.
  await page.addInitScript(() => {
    const session = { access_token: 'made-up', refresh_token: 'made-up', expires_at: 4102444800, user: { id: 'made-up-owner' } }
    localStorage.setItem('sb-database-auth-token', JSON.stringify(session))
  })
  await page.route('https://database.invalid/**', (route) => {
    const url = new URL(route.request().url())
    if (url.pathname === '/rest/v1/owners') return route.fulfill({ headers, json: [{ user_id: 'made-up-owner' }] })
    if (url.pathname === '/rest/v1/orders' && route.request().method() === 'GET') {
      return route.fulfill({ headers, json: orders.slice(Number(url.searchParams.get('offset'))) })
    }
    return route.abort()
  })
  await page.goto(new URL('owner.html', process.env.SHOP_URL).href)
})

const rows = (page) => page.getByRole('list', { name: 'Orders, newest first' }).getByRole('listitem')

test('the owner searches by name, email and number', async ({ page }) => {
  const search = page.getByLabel('Search')
  await expect(rows(page)).toHaveCount(3)

  for (const [text, name] of [
    ['kim sam', 'Kim Sample'],
    ['at@test', 'Alex Test'],
    ['#1003', 'Sam Demo'],
  ]) {
    await search.fill(text)
    await expect(rows(page)).toHaveCount(1)
    await expect(rows(page)).toContainText(name)
  }

  await search.fill('nobody')
  await expect(page.getByText('No orders found.')).toBeVisible()
  await expect(rows(page)).toHaveCount(0)

  await search.fill('')
  await expect(rows(page)).toHaveCount(3)
})

test('the owner chooses a status, also together with a search', async ({ page }) => {
  const status = page.getByLabel('Status', { exact: true })
  for (const [choice, name] of [
    ['new', 'Sam Demo'],
    ['packed', 'Kim Sample'],
    ['sent', 'Alex Test'],
  ]) {
    await status.selectOption(choice)
    await expect(rows(page)).toHaveCount(1)
    await expect(rows(page)).toContainText(name)
  }

  await page.getByLabel('Search').fill('kim')
  await expect(page.getByText('No orders found.')).toBeVisible()
  await status.selectOption('all')
  await expect(rows(page)).toContainText('Kim Sample')
})

test('a failed save keeps the order and its message in the filtered list', async ({ page }) => {
  let answer
  const asked = new Promise((resolve) => {
    page.route('https://database.invalid/rest/v1/orders**', (route) => {
      if (route.request().method() !== 'PATCH') return route.fallback()
      answer = () => route.fulfill({ status: 500, headers, json: { message: 'made-up failure' } })
      resolve()
    })
  })
  await page.getByLabel('Status', { exact: true }).selectOption('new')
  await page.getByLabel('Status of order 1003').selectOption('packed')
  await asked
  await expect(rows(page)).toContainText('Sam Demo')

  await answer()
  await expect(page.getByText('Could not save. Please try again.')).toBeVisible()
  await expect(page.getByLabel('Status of order 1003')).toHaveValue('new')
})

test('a saved status takes the order out of the filtered list', async ({ page }) => {
  await page.route('https://database.invalid/rest/v1/orders**', (route) =>
    route.request().method() === 'PATCH' ? route.fulfill({ headers, json: { id: 1003 } }) : route.fallback(),
  )
  await page.getByLabel('Status', { exact: true }).selectOption('new')
  await page.getByLabel('Status of order 1003').selectOption('packed')
  await expect(page.getByText('No orders found.')).toBeVisible()
})
