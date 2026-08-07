import{test as Base} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'

type myfixtures = {
    loginpage : LoginPage
}

export const test = Base.extend<myfixtures>({
     loginpage: async({page},use)=>{
       const loginpage = new LoginPage(page);
       await use(loginpage);

     }})
 export{expect } from '@playwright/test'   
