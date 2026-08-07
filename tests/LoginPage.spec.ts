import { test , expect } from '../Fixtures/Login.fixture'
import dotenv from 'dotenv'

 test('LoginPage',async({loginpage})=>{
    await loginpage.goto()
    await loginpage.Login(process.env.USERNAME!,process.env.PASSWORD!)

 })
