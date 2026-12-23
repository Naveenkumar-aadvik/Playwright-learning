import {test} from '@playwright/test'

test('Handling Notifications',async({browser})=>{

    let context = await browser.newContext({permissions:["notifications","camera","microphone"]})
    let page = await context.newPage()

    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.getByRole("button",{name:"Notification"}).click()
   
    let result1=await page.evaluate(()=>{
        return Notification.requestPermission();
    })
    console.log(`Permission: ${result1}`);

    // now we should deny the persmission
    await context.clearPermissions();    

    let result2 = await page.evaluate(() => {
        return Notification.requestPermission();
    });
    console.log(`Permission: ${result2}`);
    await page.waitForTimeout(2000);
     
})
