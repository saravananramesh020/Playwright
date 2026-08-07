import{test,expect} from '@playwright/test'
import { database} from '../Database/Serverconnection'
import dotenv from 'dotenv'
import { api } from '../API/APIclients';
import User from '../Test-Data/User.json';

test('API - DB validations',async({page,request})=>{
const dbuser = await database('select * from emp ');
await expect(dbuser.length).toBeGreaterThan(0)
const firstuser = await dbuser[0].username;
const apiget = new api(request);
const response =await apiget.get(process.env.APIGET!);
const result =await response.json();
await expect(response.status()).toBe(200);
await expect(firstuser).toBe(result.title);
})  
test('API - TestData validations',async({page,request})=>{
const apiget = new api(request);
const response =await apiget.get(process.env.APIGET!);
const result =await response.json();
await expect(response.status()).toBe(200);
await expect(User.api[0].title).toBe(result.title);
})  
test('DB - TestData validations',async({page,request})=>{
const dbuser = await database('select * from emp ');
await expect(dbuser.length).toBeGreaterThan(0)
const firstuser = await dbuser[0].username;
await expect(User.api[0].title).toBe(firstuser);
})  
test("duplicate check",async({page})=>{
await page.goto('https://www.programiz.com/typescript/online-compiler/')
await expect(page).toHaveTitle('Online Typescript Compiler (Editor) - Programiz')

})