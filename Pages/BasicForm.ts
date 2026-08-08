import { test, expect, Page, Locator } from '@playwright/test'
import dotenv from 'dotenv'
export class BasicForm {

    readonly page: Page;
    readonly name: Locator;
    readonly password: Locator;
    readonly email: Locator;
    readonly phone: Locator;
    readonly intro: Locator;
    readonly submit : Locator;

    constructor(page: Page) {
        this.page = page;
        this.name = page.getByTestId('text-input')
        this.password = page.getByTestId('password-input')
        this.phone = page.getByTestId('phone-input')
        this.email = page.getByTestId('email-input')
        this.intro = page.getByTestId('textarea-input')
        this.submit = page.getByTestId('form-submit')
    }
    async start(url :string){
        await this.page.goto(url)
    }
    async Basicdetails(name : string,password: string,email :string ,phone : number,intro :string){
        await this.name.fill(name)
        await this.password.fill(password)
        await this.email.fill(email)
        await this.phone.fill(phone.toString())
        await this.intro.fill(intro)
    }
    async takeScreenshot(name: string) {
    await this.page.screenshot({
        path: `reports/${name}.png`,
        fullPage: true
    });
}
    async submitbutton(){
        this.submit.click();
    }
}
