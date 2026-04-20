import { test, expect } from '@playwright/test'
import { mockProducts } from '../__fixtures__/response'
import { execSync } from 'child_process'

test.beforeEach(async ({ page }) => {
  await page.route('**/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    })
  })

  await page.goto('http://localhost:8080')
})

test('step1', async ({ page }) => {
  await page.waitForSelector('.product-card')

  const firstProduct = mockProducts[0]
  const firstProductCard = page.locator('.product-card').first()

  await expect(firstProductCard.locator('.product-name')).toHaveText(firstProduct.name)

  await expect(firstProductCard.locator('.product-description')).toHaveText(firstProduct.description)

  await expect(firstProductCard.locator('.stock-info')).toContainText(`В наличии: ${firstProduct.stock} шт.`)

  const outOfStockCard = page.locator('.product-card').nth(2)

  await expect(outOfStockCard.locator('.out-of-stock-badge')).toContainText('Нет в наличии')
  await expect(outOfStockCard.locator('.stock-info')).toContainText('В наличии: 0 шт.')
  await expect(outOfStockCard.locator('.add-to-cart-btn')).toBeDisabled()
  await expect(outOfStockCard.locator('.add-to-cart-btn')).toContainText('Нет в наличии')
})

test('step2', async ({ page }) => {
  await page.waitForSelector('.product-card')

  const cartCount = page.locator('.cart-count')

  await expect(cartCount).toHaveText('0')

  const firstAvailableProduct = page.locator('.add-to-cart-btn:not(:disabled)').first()
  await firstAvailableProduct.click()

  await expect(cartCount).toHaveText('1')

  const secondAvailableProduct = page.locator('.add-to-cart-btn:not(:disabled)').nth(1)
  await secondAvailableProduct.click()

  await expect(cartCount).toHaveText('2')

  const clearCartButton = page.locator('.clear-cart-btn:not(:disabled)')
  await clearCartButton.click()

  await expect(cartCount).toHaveText('0')

  // Проверяем что кнопка очистки корзины снова disabled
  await expect(page.locator('.clear-cart-btn:disabled')).toBeVisible()
})

test('step3', async ({ page }) => {
  await page.waitForSelector('.product-card')

  // Добавляем несколько товаров в корзину
  const availableProducts = page.locator('.add-to-cart-btn:not(:disabled)')

  // Добавляем первые три доступных товара
  for (let i = 0; i < 3; i++) {
    await availableProducts.nth(i).click()
  }

  // Открываем модалку корзины
  const cartIcon = page.locator('.cart-icon')
  await cartIcon.click()

  // Проверяем что модалка открылась
  const cartModal = page.locator('.modal-content')
  await expect(cartModal).toBeVisible()

  // Проверяем заголовок модалки
  await expect(page.locator('.modal-header h2')).toContainText('Корзина')

  // Проверяем что в таблице отображаются добавленные товары
  const cartItems = page.locator('.cart-item')
  await expect(cartItems).toHaveCount(3)

  // Проверяем структуру таблицы
  const tableHeaders = page.locator('.cart-table th')
  await expect(tableHeaders).toHaveCount(5)
  await expect(tableHeaders.nth(0)).toContainText('Товар')
  await expect(tableHeaders.nth(1)).toContainText('Цена')
  await expect(tableHeaders.nth(2)).toContainText('Количество')
  await expect(tableHeaders.nth(3)).toContainText('Сумма')

  // Закрываем модалку через кнопку "Продолжить покупки"
  const closeBtn = page.locator('.close-btn')
  await closeBtn.click()

  // Проверяем что модалка закрылась
  await expect(cartModal).not.toBeVisible()
})

test('step4', async ({ page }) => {
  const availableProducts = page.locator('.add-to-cart-btn:not(:disabled)')

  for (let i = 0; i < 3; i++) {
    await availableProducts.nth(i).click()
  }

  const cartIcon = page.locator('.cart-icon')
  await cartIcon.click()

  const cartModal = page.locator('.modal-content')
  await expect(cartModal).toBeVisible()

  const cartItems = page.locator('.cart-item')

  // Проверяем что отображается общая сумма
  const totalPrice = page.locator('.total-price')
  await expect(totalPrice).toBeVisible()
  expect(await totalPrice.innerText()).toEqual('140247 ₽')

  // Удаляем один товар из корзины через модалку
  const firstRemoveButton = page.locator('.remove-btn').first()
  await firstRemoveButton.click()

  // Проверяем что товар удалился
  await expect(cartItems).toHaveCount(2)

  // Проверяем что счетчик в шапке обновился
  await expect(page.locator('.cart-count')).toHaveText('2')

  // проверка линтера
  execSync('npx eslint . --max-warnings=0', {
    cwd: process.cwd(),
    encoding: 'utf-8',
    stdio: 'pipe',
  })
})
