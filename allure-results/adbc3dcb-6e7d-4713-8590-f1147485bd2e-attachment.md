# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hr.spec.ts >> hr studio
- Location: tests\hr.spec.ts:3:5

# Error details

```
Error: locator.fill: Unexpected token "" while parsing css selector "". Did you mean to CSS.escape it?
Call log:
  - waiting for

```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('hr studio', async ({ page }) => {
  4  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  5  | 
  6  |   console.log('the orange hrm')
  7  | 
  8  |   await page.waitForLoadState();
  9  | 
  10 |   page.pause()
  11 | 
> 12 |   await page.locator('').fill('');
     |                          ^ Error: locator.fill: Unexpected token "" while parsing css selector "". Did you mean to CSS.escape it?
  13 | 
  14 |   
  15 | 
  16 | 
  17 | });
  18 | 
```