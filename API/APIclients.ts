import { test,expect, APIRequestContext } from '@playwright/test'
import dotenv from 'dotenv'
export class api {
constructor(private request : APIRequestContext)
{}
async get(url: string) {
    return await  this.request.get(url);
 }
async post(url : string,data : undefined){
    return await this.request.post(url,{data:data});
}
async put(url : string, data :any){
    return await this.request.put(url,{data:data})
}
async delete(url :string){
      return await this.request.delete(url)
}
}
