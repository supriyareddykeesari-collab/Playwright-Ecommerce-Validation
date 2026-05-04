const test = require('@playwright/test' );


test("Print the first item" , async ({browser , page})=>
{
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill("supriya.sweetyreddy827@gmail.com");
    await page.locator('#userPassword').fill("Sweety@09");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
   console.log(await page.locator('.card-body b').first().textContent());
   console.log(await page.locator('.card-body b').allTextContents());



})