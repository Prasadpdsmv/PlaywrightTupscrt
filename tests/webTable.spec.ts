import { test, expect} from '@playwright/test';

const data:string [] =['ram', 'p', '123@gmail.com', '12', '23000','QA'];
// this data we should pass in the test function

test('web table with dynamic data', async({page})=>{

    await page.goto('https://demoqa.com/webtables');
    await page.waitForLoadState();

    await page.getByRole('button', {name: 'Add'}).click();

    await page.getByText('Registration Form').isVisible();

    console.log("the data from the array "+data.at(0));

    let name:string='sdf';
    
    await page.locator('#firstName').fill(name);
    await page.locator('#lastName').fill('p');
    await page.locator('#userEmail').fill('1234@gmail.com');
    await page.locator('#age').fill('12');
    await page.locator('#salary').fill('23000');
    await page.locator('#department').fill('QA');
    await page.locator('#submit').click();

    // table verification
     const table =page.locator("tbody");

     const row=table.locator('tr').filter({hasText: 'ram'})
 
    await expect(row.filter({hasText:'ram'})).toBeVisible();


    await page.waitForTimeout(5000);

    console.log(" the row data is "+ await row.filter({hasText: 'ram'}).locator('td').allTextContents());

})
