// Server-only membership guard prototype; not wired into public Pages.
// Supply a server-side session store and OAuth exchange separately.
export function makeMembershipGuard({loadSession, revokeSession, guildId, fetchImpl=fetch, now=Date.now}) {
  if (!/^\d{17,20}$/.test(guildId)) throw new Error("Invalid guild configuration");
  return async function authorize(sessionId) {
    if (!sessionId) return {ok:false,status:401};
    const session=await loadSession(sessionId);
    if (!session || !session.accessToken || !Number.isFinite(session.expiresAt) || session.expiresAt<=now()) {
      if(session) await revokeSession(sessionId);
      return {ok:false,status:401};
    }
    // Revalidate every protected request; never trust client guild claims.
    let response;
    try {
      response=await fetchImpl("https://discord.com/api/v10/users/@me/guilds/"+guildId+"/member",{
        headers:{Authorization:"Bearer "+session.accessToken},redirect:"error",signal:AbortSignal.timeout(5000)
      });
    } catch { return {ok:false,status:503}; }
    if ([401,403,404].includes(response.status)) {
      await revokeSession(sessionId);
      return {ok:false,status:403};
    }
    if (!response.ok) return {ok:false,status:503};
    let member;
    try { member=await response.json(); } catch { return {ok:false,status:503}; }
    if (!session.userId || member?.user?.id!==session.userId || member.pending===true) {
      await revokeSession(sessionId);
      return {ok:false,status:403};
    }
    return {ok:true,userId:session.userId};
  };
}
