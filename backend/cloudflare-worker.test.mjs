import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { verifyMembership } from './cloudflare-worker.mjs';

const guild = '123456789012345678';
const user = '987654321098765432';
const member = {user:{id:user},pending:false};
const response = (body,status=200) => new Response(JSON.stringify(body),{status});
test('valid current member and server-selected guild', async () => {
  assert.equal(await verifyMembership('test-token',guild,async (url,opts)=>{
    assert.equal(url,'https://discord.com/api/v10/users/@me/guilds/'+guild+'/member');
    assert.equal(opts.headers.Authorization,'Bearer test-token');
    assert.equal(opts.redirect,'error');
    return response(member);
  }),true);
});
test('missing token and malformed guild never call Discord', async ()=>{
  let calls=0; const fetcher=async()=>{calls++;return response(member);};
  assert.equal(await verifyMembership('',guild,fetcher),false);
  assert.equal(await verifyMembership('token','invalid',fetcher),false);
  assert.equal(calls,0);
});
for (const status of [401,403,404,429,500]) {
  test('Discord HTTP '+status+' fails closed',async()=>{
    assert.equal(await verifyMembership('token',guild,async()=>response({},status)),false);
  });
}
test('pending screening and malformed identity rejected',async()=>{
  for(const body of [{...member,pending:true},{user:{id:'bad'}},{}]){
    assert.equal(await verifyMembership('token',guild,async()=>response(body)),false);
  }
});
test('network and JSON failures rejected',async()=>{
  assert.equal(await verifyMembership('token',guild,async()=>{throw Error('offline');}),false);
  assert.equal(await verifyMembership('token',guild,async()=>new Response('not JSON')),false);
});
test('membership removal is rejected on next verification',async()=>{
  let current=true;
  const fetcher=async()=>current?response(member):response({},404);
  assert.equal(await verifyMembership('token',guild,fetcher),true);
  current=false;
  assert.equal(await verifyMembership('token',guild,fetcher),false);
});
test('unconfigured worker denies direct and forged requests',async()=>{
  for(const path of ['/','/api/catalog','/index.html','/auth/callback?code=fake']){
    const res=await worker.fetch(new Request('https://example.test'+path,{headers:{Authorization:'Bearer fake',Cookie:'session=fake'}}),{});
    assert.equal(res.status,503);
    assert.equal(res.headers.get('Cache-Control'),'no-store');
  }
});
