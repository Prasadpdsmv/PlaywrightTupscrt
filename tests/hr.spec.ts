import { expect, test } from '@playwright/test';

test('hr studio', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  console.log('the orange hrm')

  await page.waitForLoadState();

  await page.pause()

  await page.locator('').fill('');

  await page.getByRole('button', {name: 'login'}).click();
  

  


});
