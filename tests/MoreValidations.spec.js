const {test, expect} = require('@playwright/test')

test("More Validations",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goBack();
    //await page.goForward();
   // await expect(page.locator("#displayed-text").toBeHidden);
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    page.on('dialog', dialog => dialog.accept());
    //page.on('dialog', dialog => dialog.dismiss());
    //click button now that dialog box is gone
    await page.locator("#confirmbtn").click();
    //hover
    await page.locator("#mousehover").hover();
    const framesPage = page.frameLocator("#courses-iframe");

    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".test h2").textContent();
    console.log(testCheck.split(" ")[1]);

});