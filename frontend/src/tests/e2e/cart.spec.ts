import { test, expect } from '@playwright/test'

test.describe('Carrito de compras', () => {
  test.beforeEach(async ({ page }) => {
    // Limpia el localStorage para empezar con carrito vacío
    await page.goto('/')
    await page.evaluate(() => {
      localStorage.removeItem('nova-store-cart')
      localStorage.removeItem('nova-store-wishlist')
      localStorage.removeItem('nova-store-recently-viewed')
    })
    await page.reload()
    await page.waitForSelector('[aria-label*="—"]', { timeout: 10000 })
  })

  test('el carrito empieza vacío', async ({ page }) => {
    await page.getByRole('button', { name: /abrir carrito/i }).click()
    await expect(page.getByText('Tu carrito está vacío')).toBeVisible()
  })

  test('agrega un producto al carrito desde el catálogo', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    const firstEnabled = addBtns.first()
    await firstEnabled.click()

    const drawer = page.getByRole('dialog', { name: /carrito de compras/i })
    await expect(drawer).toBeVisible()
    await expect(drawer.getByRole('list', { name: /productos en el carrito/i })).toBeVisible()
  })

  test('el badge del carrito se actualiza al agregar un producto', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    await addBtns.first().click()

    // Cierra el drawer
    await page.getByRole('button', { name: /cerrar carrito/i }).click()

    // El badge debe mostrar 1
    await expect(page.getByLabel(/carrito.*1/i)).toBeVisible()
  })

  test('incrementa la cantidad de un producto', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    await addBtns.first().click()

    const drawerDialog = page.getByRole('dialog', { name: /carrito de compras/i })
    await expect(drawerDialog).toBeVisible()

    await drawerDialog.getByRole('button', { name: /aumentar cantidad/i }).click()
    await expect(drawerDialog.getByText(/2 artículos/)).toBeVisible()
  })

  test('elimina un producto del carrito', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    await addBtns.first().click()

    const drawer = page.getByRole('dialog', { name: /carrito de compras/i })
    const deleteBtn = drawer.getByRole('button', { name: /eliminar/i }).first()
    await deleteBtn.click()

    await expect(page.getByText('Tu carrito está vacío')).toBeVisible()
  })

  test('muestra el subtotal correctamente', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    await addBtns.first().click()

    const drawer = page.getByRole('dialog', { name: /carrito de compras/i })
    // El subtotal debe aparecer en formato COP
    await expect(drawer.getByText(/subtotal/i)).toBeVisible()
    await expect(drawer.getByText(/\$\s*[\d.]+/)).toBeVisible()
  })

  test('el carrito persiste en localStorage al recargar', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    await addBtns.first().click()
    await page.getByRole('button', { name: /cerrar carrito/i }).click()

    // Recarga la página
    await page.reload()
    await page.waitForSelector('[aria-label*="—"]', { timeout: 10000 })

    // El badge del carrito debe seguir mostrando el ítem
    const cartBtn = page.getByRole('button', { name: /abrir carrito/i })
    await cartBtn.click()
    const drawer = page.getByRole('dialog', { name: /carrito de compras/i })
    await expect(drawer.getByRole('list', { name: /productos en el carrito/i })).toBeVisible()
  })

  test('muestra "Envío gratis" cuando el subtotal supera $500.000', async ({ page }) => {
    // Busca un producto caro (laptop, monitor, silla) que supere $500k por sí solo
    const searchInput = page.getByPlaceholder(/buscar productos/i)
    await searchInput.fill('laptop')
    await page.waitForTimeout(600)

    const addBtns = page.getByRole('button', { name: /añadir.*carrito/i })
    if (await addBtns.count() > 0) {
      await addBtns.first().click()
      const drawer = page.getByRole('dialog', { name: /carrito de compras/i })
      await expect(drawer.getByText(/envío gratis aplicado/i)).toBeVisible()
    }
  })

  test('el drawer del carrito se cierra con la tecla Escape', async ({ page }) => {
    await page.getByRole('button', { name: /abrir carrito/i }).click()
    const drawer = page.getByRole('dialog', { name: /carrito de compras/i })
    await expect(drawer).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(drawer).not.toBeVisible()
  })

  test('agrega producto desde el modal de vista rápida', async ({ page }) => {
    // Hover sobre una tarjeta para que aparezca "Vista rápida"
    const firstCard = page.locator('article[aria-label]').first()
    await firstCard.hover()

    const quickViewBtn = firstCard.getByRole('button', { name: /vista rápida/i })
    await quickViewBtn.click()

    const modal = page.getByRole('dialog', { name: /vista rápida/i })
    await expect(modal).toBeVisible()

    const addBtn = modal.getByRole('button', { name: /añadir al carrito/i })
    const isDisabled = await addBtn.isDisabled()
    if (!isDisabled) {
      await addBtn.click()
      await expect(page.getByRole('dialog', { name: /carrito de compras/i })).toBeVisible()
    }
  })
})
