import{test,expect} from '@playwright/test'
import { Page,Locator } from '@playwright/test'
export class LoginPage{

    readonly page : Page;
    readonly username : Locator;
    readonly password : Locator;
    readonly button : Locator;
    constructor(page:Page){
        this.page = page;
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' }) ;
        this.button =   page.getByRole('button', { name: 'Submit' })   ;
    }
    async goto(){
        await this.page.goto('https://practicetestautomation.com/practice-test-login/')
    }
    async Login(username : string, password : string){
           await this.username.fill(username);
           await this.password.fill(password);
           await this.button.click();

    }
}