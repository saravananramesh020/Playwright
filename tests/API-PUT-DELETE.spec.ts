import { test,expect } from '@playwright/test'
import dotenv from 'dotenv'

test('api get request',async({request})=>{
const response = await request.put('https://jsonplaceholder.typicode.com//posts/1',{
  data : {
           userId : 1 ,title: "my first test"
        }
});
const result = await response.json();
console.log(result);
await expect(response.status()).toBe(200);
})
test('api-delete',async({request})=>{
const response = await request.delete('https://jsonplaceholder.typicode.com//posts/1')
await expect(response.status()).toBe(200);
})