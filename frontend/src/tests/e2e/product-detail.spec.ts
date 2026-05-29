import { test, expect } from '@playwright/test'

test.describe('Vista detalle del producto', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForSelector('[aria-label*="—"]', { timeout: 10000 })

    // Navega al primer producto del catálogo
    await page.locator('article[aria-label]').first().click()
    await page.waitForURL('**/products/**')
  })

  test('muestra el nombre del producto en un h1', async ({ page }) => {
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeVisible()
    const name = await h1.textContent()
    expect(name?.trim().length).toBeGreaterThan(0)
  })

  test('muestra la galería de imágenes', async ({ page }) => {
    const mainImage = page.locator('img[alt*="imagen 1"]')
    await expect(mainImage).toBeVisible()
  })

  test('muestra el precio formateado en pesos colombianos', async ({ page }) => {
    // Precio con formato COP ($X.XXX.XXX)
    await expect(page.getByText(/\$\s*[\d.]+/)).toBeVisible()
  })

  test('muestra el rating con estrellas', async ({ page }) => {
    await expect(page.getByRole('img', { name: /estrellas/i })).toBeVisible()
  })

  test('muestra el breadcrumb de navegación', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: /ruta de navegación/i })).toBeVisible()
    await expect(page.getByRole('link', { name: /catálogo/i })).toBeVisible()
  })

  test('el breadcrumb "Catálogo" vuelve al listado', async ({ page }) => {
    await page.getByRole('link', { name: /catálogo/i }).click()
    await expect(page).toHaveURL('/')
  })

  test('muestra la sección de productos relacionados', async ({ page }) => {
    const related = page.getByRole('region', { name: /productos relacionados/i })
    await expect(related).toBeVisible()
  })

  test('el botón "Añadir al carrito" funciona y abre el drawer', async ({ page }) => {
    const addBtn = page.getByRole('button', { name: /añadir.*carrito/i }).first()
    const isDisabled = await addBtn.isDisabled()

    if (!isDisabled) {
      await addBtn.click()
      // El CartDrawer debe aparecer
      await expect(page.getByRole('dialog', { name: /carrito de compras/i })).toBeVisible()
    }
  })

  test('el botón de favoritos guarda el producto', async ({ page }) => {
    // El corazón está en la row de category/inventory dentro de la tarjeta
    const heartBtns = page.getByRole('button', { name: /favoritos/i })
    if (await heartBtns.count() > 0) {
      await heartBtns.first().click()
      // El contador de favoritos en el header debe aparecer
      await expect(page.getByLabel(/mis favoritos/i)).toBeVisible()
    }
  })

  test('muestra la sección de vistos recientemente al visitar un segundo producto', async ({ page }) => {
    // Vuelve al catálogo y visita otro producto
    await page.goto('/')
    await page.waitForSelector('[aria-label*="—"]', { timeout: 10000 })
    await page.locator('article[aria-label]').nth(1).click()
    await page.waitForURL('**/products/**')

    // Ahora debe aparecer "Vistos recientemente"
    await expect(page.getByRole('region', { name: /vistos recientemente/i })).toBeVisible()
  })
})
