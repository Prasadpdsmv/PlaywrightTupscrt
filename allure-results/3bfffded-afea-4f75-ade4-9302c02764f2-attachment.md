# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demowebShop.spec.ts >> the groups of tets  >> make my trip
- Location: tests\demowebShop.spec.ts:46:9

# Error details

```
Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.makemytrip.com/
Call log:
  - navigating to "https://www.makemytrip.com/", waiting until "load"

```

# Test source

```ts
  1  | import {test, expect, Locator} from '@playwright/test';
  2  | 
  3  | test('demowebShop home page', async ({page}) => {
  4  |     await page.goto('https://demowebshop.tricentis.com/');
  5  |     await expect(page).toHaveTitle(/Demo Web Shop/);
  6  | 
  7  |     console.log('Title of the page is: ' + await page.title());
  8  |     
  9  | });
  10 | 
  11 | test('select jeans from apprearls and proceed to check out', async({page}) =>{
  12 | 
  13 |     await page.goto('https://demowebshop.tricentis.com/');
  14 |    // await page.getByRole('link', {name: 'Apparel & Shoes'}).click();
  15 | 
  16 |    await page.locator('.top-menu').getByRole('link', {name: 'Apparel & Shoes'}).click();
  17 |    
  18 | 
  19 |     await page.waitForLoadState();
  20 | 
  21 |     await page.locator('.item-box')
  22 |             .filter({has : page.getByText('Blue jeans')})
  23 |             .getByRole('button').click();
  24 | });
  25 | test('select the drag and drop', async({page})=>{
  26 | 
  27 |     await page.goto('https://demo.automationtesting.in/Register.html');
  28 | 
  29 |     await page.getByRole('link', {name : 'Interactions'}).hover();
  30 | 
  31 |     await page.waitForTimeout(3000);
  32 |     await page.getByText('Drag and Drop').hover();
  33 |     await page.getByText('Static').click();
  34 | 
  35 |     await page.waitForLoadState();
  36 | 
  37 |     const dragSource:Locator= page.locator('#angular');
  38 |     const dragTarget:Locator= page.locator('#droparea');
  39 | 
  40 |     await dragSource.dragTo(dragTarget);
  41 | });
  42 | 
  43 | test.describe('the groups of tets ', async() =>{
  44 |     console.log("we can group the tests here in the ");
  45 | 
  46 |     test('make my trip', async({page})=>{
  47 | 
> 48 |         await page.goto('https://www.makemytrip.com/');
     |                    ^ Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.makemytrip.com/
  49 |         await page.waitForLoadState();
  50 | 
  51 |          await page.pause();
  52 |         const chatBotMinimize:Locator =  page.getByAltText('minimize');
  53 |         if(await chatBotMinimize.isVisible()){
  54 | 
  55 |             console.log('the chat bot is visible and am closing')
  56 |             await chatBotMinimize.click();
  57 |         
  58 | 
  59 |         }
  60 |         await page.getByPlaceholder('From').fill('Delhi');
  61 |         await page.getByPlaceholder('To').fill('Hyderabad');
  62 | 
  63 |         await page.waitForTimeout(5000);
  64 |         await page.getByText('Search').click();
  65 | 
  66 | 
  67 |     })
  68 | 
  69 | 
  70 | 
  71 | })
  72 | 
  73 | 
```