import { test,expect } from "../Fixtures/Submit.fixture";
import dotenv from 'dotenv'
test.beforeAll('',()=>{
console.log('the basic form starts')
})
test.beforeEach('starting the webpage',async({formpage})=>{
 await formpage.start(process.env.BASEURL!)
})
test('Positive testcases',async({formpage})=>{
     await formpage.Basicdetails('saran','saran@1','s@gmail.com',8939527751,'iam a qa engineer')
     await formpage.submitbutton();
     })
test("negative testcases",async({formpage})=>{
 await formpage.Basicdetails('',' ',' ',0,' ');
 await formpage.submitbutton();
})     
test.afterEach(async ({ formpage }, testInfo) => {

    if (testInfo.status !== testInfo.expectedStatus) {

        await formpage.takeScreenshot(testInfo.title);
    }
});
test.afterAll('',async()=>{

    console.log("test completed")
})