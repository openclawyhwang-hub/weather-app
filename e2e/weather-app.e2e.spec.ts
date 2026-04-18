import { test, expect } from '@playwright/test'

test.describe('Weather App E2E', () => {
  test('應該成功載入首頁', async ({ page }) => {
    await page.goto('http://localhost:5173')
    
    await expect(page).toHaveTitle(/天氣預報/)
    await expect(page.getByText('天氣預報')).toBeVisible()
  })

  test('應該顯示當前天氣', async ({ page }) => {
    await page.goto('http://localhost:5173')
    
    await expect(page.getByText(/台北/)).toBeVisible()
    await expect(page.getByText(/\d+°/)).toBeVisible()
  })

  test('應該顯示 10 天預報', async ({ page }) => {
    await page.goto('http://localhost:5173')
    
    await expect(page.getByText('10 天預報')).toBeVisible()
    await expect(page.locator('.glass').nth(1)).toBeVisible()
  })

  test('應該能切換城市', async ({ page }) => {
    await page.goto('http://localhost:5173')
    
    const select = page.locator('select')
    await select.selectOption('2')
    
    await expect(select).toHaveValue('2')
  })

  test('應該能點擊我的位置按鈕', async ({ page }) => {
    await page.goto('http://localhost:5173')
    
    const locationButton = page.getByText('📍 我的位置')
    await expect(locationButton).toBeVisible()
    await locationButton.click()
    
    // 檢查是否請求地理位置（需要瀏覽器權限）
    // 這個測試可能會因為權限問題失敗
  })
})
