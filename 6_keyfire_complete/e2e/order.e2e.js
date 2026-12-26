import { expect, test } from '@playwright/test'

let sent

test.beforeEach(async ({ page }) => {
  sent = []
  // The made-up answer of the database function place_order.
  await page.route('https://database.invalid/**', (route) => {
    sent.push(route.request().postDataJSON())
    return route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: { order_number: 1001, total_cents: 37800 },
    })
  })
  await page.goto(process.env.SHOP_URL)
})

test('a customer orders two keyboards in Lava and Copper', async ({ page }) => {
  await page.getByRole('group', { name: 'Light' }).getByText('Lava').click()
  await page.getByRole('group', { name: 'Case' }).getByText('Copper').click()
  await page.getByLabel('Name').fill('Sam Demo')
  await page.getByLabel('Email').fill('sam@example.com')
  await page.getByRole('button', { name: 'One more' }).click()

  // Worked out by the page itself, before anything is sent.
  await expect(page.getByRole('status', { name: 'Total' })).toHaveText('€378')

  await page.getByRole('button', { name: 'Place test order' }).click()

  await expect(page.getByText('Test order 1001 saved.')).toBeVisible()
  await expect(page.getByText('2 × Keyfire, Lava light, Copper case. Total €378.')).toBeVisible()
  expect(sent).toEqual([
    {
      p_name: 'Sam Demo',
      p_email: 'sam@example.com',
      p_light: 'Lava',
      p_case: 'Copper',
      p_amount: 2,
      p_request_id: expect.stringMatching(/^[0-9a-f-]{36}$/),
    },
  ])
})

test('an order without a name is refused with a message', async ({ page }) => {
  await page.getByLabel('Email').fill('sam@example.com')
  await page.getByRole('button', { name: 'Place test order' }).click()

  await expect(page.getByText('Please enter your name.')).toBeVisible()
  await expect(page.getByLabel('Name')).toBeFocused()
  expect(sent).toEqual([])
})

test('an order sent again after a lost answer keeps its id', async ({ page }) => {
  let lost = true
  await page.route('https://database.invalid/**', (route) => {
    if (!lost || route.request().method() !== 'POST') return route.fallback()
    lost = false
    sent.push(route.request().postDataJSON())
    return route.abort()
  })
  await page.getByLabel('Name').fill('Sam Demo')
  await page.getByLabel('Email').fill('sam@example.com')
  await page.getByRole('button', { name: 'Place test order' }).click()
  await expect(page.getByText('It may have been saved.')).toBeVisible()

  await page.getByRole('button', { name: 'Place test order' }).click()
  await expect(page.getByText('Test order 1001 saved.')).toBeVisible()
  expect(sent).toHaveLength(2)
  expect(sent[1].p_request_id).toBe(sent[0].p_request_id)

  // A new order, even with the same words, gets a new id.
  await page.getByRole('button', { name: 'New test order' }).click()
  await page.getByLabel('Name').fill('Sam Demo')
  await page.getByLabel('Email').fill('sam@example.com')
  await page.getByRole('button', { name: 'Place test order' }).click()
  await expect(page.getByText('Test order 1001 saved.')).toBeVisible()
  expect(sent[2].p_request_id).not.toBe(sent[0].p_request_id)
})

test('a refusal by the database says the order did not go through', async ({ page }) => {
  await page.route('https://database.invalid/**', (route) =>
    route.fulfill({
      status: 400,
      headers: { 'access-control-allow-origin': '*' },
      json: { code: 'P0001', message: 'Nothing can be ordered right now.' },
    }),
  )
  await page.getByLabel('Name').fill('Sam Demo')
  await page.getByLabel('Email').fill('sam@example.com')
  await page.getByRole('button', { name: 'Place test order' }).click()
  await expect(page.getByText('your order did not go through')).toBeVisible()
})
