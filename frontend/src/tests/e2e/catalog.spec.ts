import { test, expect } from '@playwright/test'

test.describe('Catálogo de productos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Espera a que carguen los productos (desaparecen los skeletons)
    await page.waitForSelector('[aria-label*="—"]', { timeout: 10000 })
  })

  test('muestra productos al cargar la página sin interacción del usuario', async ({ page }) => {
    // Verifica que los productos cargan automáticamente al montar
    const cards = page.locator('article[aria-label]')
    await expect(cards.first()).toBeVisible()
    const count = await cards.count()
    expect(count).toBeGreaterThan(0)
  })

  test('muestra el encabezado con el logo de Nova Store', async ({ page }) => {
    await expect(page.getByRole('link', { name: /nova store/i })).toBeVisible()
  })

  test('muestra el contador de productos encontrados', async ({ page }) => {
    await expect(page.getByText(/productos encontrados/i)).toBeVisible()
  })

  test('filtra por categoría al hacer clic en un checkbox', async ({ page }) => {
    // Obtiene el total inicial
    const initialText = await page.getByText(/productos encontrados/i).textContent()
    const initialCount = parseInt(initialText ?? '0')

    // Filtra por Electrónica
    await page.getByLabel(/electrónica/i).check()
    await page.waitForTimeout(500)

    const filteredText = await page.getByText(/productos encontrados/i).textContent()
    const filteredCount = parseInt(filteredText ?? '0')

    expect(filteredCount).toBeGreaterThan(0)
    expect(filteredCount).toBeLessThanOrEqual(initialCount)
  })

  test('la búsqueda por texto filtra los productos', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/buscar productos/i)
    await searchInput.fill('laptop')
    await page.waitForTimeout(600) // espera debounce 300ms + render

    const cards = page.locator('article[aria-label]')
    const count = await cards.count()
    expect(count).toBeGreaterThan(0)

    // Al menos una tarjeta debe mencionar laptop
    const firstCardLabel = await cards.first().getAttribute('aria-label')
    expect(firstCardLabel?.toLowerCase()).toContain('laptop')
  })

  test('muestra empty state cuando la búsqueda no tiene resultados', async ({ page }) => {
    const searchInput = page.getByPlaceholder(/buscar productos/i)
    await searchInput.fill('xyzproductoquenoexiste123')
    await page.waitForTimeout(600)

    await expect(page.getByText('Sin resultados')).toBeVisible()
  })

  test('navega a la página de detalle al hacer clic en una tarjeta', async ({ page }) => {
    const firstCard = page.locator('article[aria-label]').first()
    await firstCard.click()

    await expect(page).not.toHaveURL('/')
    await expect(page.url()).toContain('/products/')
  })

  test('el filtro de categoría se refleja en la URL', async ({ page }) => {
    await page.getByLabel(/ropa/i).check()
    await page.waitForTimeout(400)

    expect(page.url()).toContain('cat=ropa')
  })

  test('el botón de filtros abre el drawer en mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')
    await page.waitForSelector('[aria-label*="—"]', { timeout: 10000 })

    const filterBtn = page.getByRole('button', { name: /abrir filtros/i })
    await filterBtn.click()

    await expect(page.getByRole('dialog', { name: /filtros/i })).toBeVisible()
  })
})
