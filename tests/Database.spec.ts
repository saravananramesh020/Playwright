import{test,expect} from '@playwright/test'
import User from '../Test-Data/User.json'
import { database } from '../Database/Serverconnection'
test('Database Connection',async()=>{

const validate = await database('select * from emp where id=1');
await expect(validate.length).toBeGreaterThan(0);
await expect(validate[0].username).toBe('saran');
await expect(validate[0].username).toBe(User.users[0].Username)
})