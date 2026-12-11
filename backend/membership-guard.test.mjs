import test from 'node:test';
import assert from 'node:assert/strict';
import {makeMembershipGuard} from './membership-guard.mjs';

const guildId='123456789012345678';
const userId='234567890123456789';
function fixture({status=200, member={user:{id:userId}}, expired=false, offline=false}={}) {
  const sessions=new Map([['session',{userId,accessToken:'test-only',expiresAt:expired?999:2000}]]);
  let calls=0;
  const guard=makeMembershipGuard({guildId,now:()=>1000,
    loadSession:async id=>sessions.get(id),revokeSession:async id=>sessions.delete(id),
    fetchImpl:async (url,options)=>{
      calls++;
      assert.equal(url,'https://discord.com/api/v10/users/@me/guilds/'+guildId+'/member');
      assert.equal(options.headers.Authorization,'Bearer test-only');
      if(offline) throw Error('offline');
      return {status,ok:status===200,json:async()=>member};
    }});
  return {guard,sessions,calls:()=>calls};
}
test('direct visitor denied without API call',async()=>{const f=fixture();assert.deepEqual(await f.guard(null),{ok:false,status:401});assert.equal(f.calls(),0);});
test('member authorized and revalidated each request',async()=>{const f=fixture();assert.deepEqual(await f.guard('session'),{ok:true,userId});await f.guard('session');assert.equal(f.calls(),2);});
for(const status of [401,403,404]) test('membership rejection '+status+' revokes session',async()=>{const f=fixture({status});assert.deepEqual(await f.guard('session'),{ok:false,status:403});assert.equal(f.sessions.size,0);assert.deepEqual(await f.guard('session'),{ok:false,status:401});});
test('expired session revoked',async()=>{const f=fixture({expired:true});assert.deepEqual(await f.guard('session'),{ok:false,status:401});assert.equal(f.sessions.size,0);});
test('wrong identity rejected',async()=>{const f=fixture({member:{user:{id:'wrong'}}});assert.deepEqual(await f.guard('session'),{ok:false,status:403});assert.equal(f.sessions.size,0);});
test('pending member rejected',async()=>{const f=fixture({member:{user:{id:userId},pending:true}});assert.deepEqual(await f.guard('session'),{ok:false,status:403});});
test('outage fails closed',async()=>{const f=fixture({offline:true});assert.deepEqual(await f.guard('session'),{ok:false,status:503});});
test('rate limit fails closed',async()=>{const f=fixture({status:429});assert.deepEqual(await f.guard('session'),{ok:false,status:503});});
