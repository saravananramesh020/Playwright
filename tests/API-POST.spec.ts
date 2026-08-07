import { test,expect } from '@playwright/test'
import dotenv from 'dotenv'

test('api get request',async({request})=>{
const response = await request.post(process.env.APIPOST!,{
  data : {title: "my first API test",
           body: "learning by doing",
           userId : 1}
});
const result = await response.json();
console.log(result);
await expect(response.status()).toBe(201);
})