import{ test, expect } from '@playwright/test';

test('has title', async({page}) => {

    await page.goto('https://playwright.dev/');
    await page.title();
    console.log('Title of the page is: ' + await page.title());
    
});



function add(a: number, b: number): number {
    return a + b;
}

add(2, 3); // This will return 5