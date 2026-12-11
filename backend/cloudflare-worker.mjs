// Fail-closed membership gate. No entertainment assets are served by this worker yet.
const headers = {'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply = (body,status) => new Response(body,{status,headers});
export async function verifyMembership(token,guildId,fetcher=fetch) {
  if (!token || !/^\d{17,20}$/.test(guildId || '')) return false;
  try {
    const res = await fetcher('https://discord.com/api/v10/users/@me/guilds/'+guildId+'/member',{
      headers:{Authorization:'Bearer '+token},redirect:'error'
    });
    if (!res.ok) return false;
    const member=await res.json();
    return Boolean(member.user && /^\d{17,20}$/.test(member.user.id) && member.pending !== true);
  } catch { return false; }
}
export default {
  async fetch(request,env) {
    // No client-supplied identity or guild ID is trusted. OAuth/session integration is pending.
    return reply('The Lounge TV: member authentication is not configured yet.',503);
  }
};
