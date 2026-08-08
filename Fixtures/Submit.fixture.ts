import{test as base} from '@playwright/test'
import { BasicForm } from '../Pages/BasicForm'
import dotenv from 'dotenv'

type myfixtures={
    formpage : BasicForm;
}
export const test = base.extend<myfixtures>({

    formpage: async({page},use)=>{

        const formpage = new BasicForm(page);
        await use(formpage);
    }})

export {expect} from '@playwright/test';