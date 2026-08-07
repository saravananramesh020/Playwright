import { test,expect } from '@playwright/test'
import dotenv from 'dotenv'
test('api get request',async({request})=>{
const response = await request.get(process.env.APIGET!);
const result = response.json();
await expect(response.status()).toBe(200);
})