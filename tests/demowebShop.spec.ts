import {test, expect, Locator} from '@playwright/test';

test('demowebShop home page', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/');
    await expect(page).toHaveTitle(/Demo Web Shop/);

    console.log('Title of the page is: ' + await page.title());
    
});

test('select jeans from apprearls and proceed to check out', async({page}) =>{

    await page.goto('https://demowebshop.tricentis.com/');
   // await page.getByRole('link', {name: 'Apparel & Shoes'}).click();

   await page.locator('.top-menu').getByRole('link', {name: 'Apparel & Shoes'}).click();
   

    await page.waitForLoadState();

    await page.locator('.item-box')
            .filter({has : page.getByText('Blue jeans')})
            .getByRole('button').click();
});
test('select the drag and drop', async({page})=>{

    await page.goto('https://demo.automationtesting.in/Register.html');

    await page.getByRole('link', {name : 'Interactions'}).hover();

    await page.waitForTimeout(3000);
    await page.getByText('Drag and Drop').hover();
    await page.getByText('Static').click();

    await page.waitForLoadState();

    const dragSource:Locator= page.locator('#angular');
    const dragTarget:Locator= page.locator('#droparea');

    await dragSource.dragTo(dragTarget);
});

test.describe('the groups of tets ', async() =>{
    console.log("we can group the tests here in the ");

    test('make my trip', async({page})=>{

        await page.goto('https://www.makemytrip.com/');
        await page.waitForLoadState();

         await page.pause();
        const chatBotMinimize:Locator =  page.getByAltText('minimize');
        if(await chatBotMinimize.isVisible()){

            console.log('the chat bot is visible and am closing')
            await chatBotMinimize.click();
        

        }
        await page.getByPlaceholder('From').fill('Delhi');
        await page.getByPlaceholder('To').fill('Hyderabad');

        await page.waitForTimeout(5000);
        await page.getByText('Search').click();


    })



})

