import{test,expect} from '@playwright/test'
import {Client} from 'pg'
import dotenv from 'dotenv'
export async function database(query : string){

const connect = new Client({
    host : process.env.HOST!,
    port :  Number(process.env.PORT!),
    user : process.env.DBUSER!,
    password : process.env.DBPASSWORD!,
    database: process.env.DBNAME
}
)
await connect.connect();
const result= await connect.query(query);
await connect.end();
return result.rows;
}