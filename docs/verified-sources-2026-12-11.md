# Verified sources — 2026-12-11

Update 23: Movie Central verified channel descriptions explicitly identify full films and licenses. Embedding and Discord playback not yet tested.

| Film | Video ID | Licensor stated by uploader |
|---|---|---|
| Never Let Go (2015) | dQgr6D37IeI | Archstone Entertainment |
| Monsters of Man (2020) | VZQmj6bH5cY | MRT Films Pty Ltd |

Sources: https://www.youtube.com/watch?v=dQgr6D37IeI and https://www.youtube.com/watch?v=VZQmj6bH5cY . Use official embeds only. Do not duplicate IDs.

Update 22 Pages workflow 48733208413 succeeded. Update 23 code commit 6cc8809de75a9e7a483bf55d19358202c4873c02. Eight modern titles in source. Target 100 by Dec 31 requires about five net additions/day; use smaller batches rather than block.

## Security critical path
Discord documents GET /users/@me/guilds/{guild.id}/member with guilds.members.read scope: https://github.com/discord/discord-api-docs/blob/main/developers/resources/user.mdx . Use server-side authorization code exchange, state validation, short-lived opaque sessions and membership revalidation, fail closed on API errors, no secrets in repo. Protect catalog and routes; retire public Pages application at launch. Investigate free serverless hosting subject to existing account/authorization and Activity proxy compatibility. Public media links cannot be made private. No hosting provisioned. Test member, nonmember, revoked, expired, direct URL and mobile Activity before launch.

## Update 25 candidate audit
- Fatal Call (2012), LqBzChPzraU, https://www.youtube.com/watch?v=LqBzChPzraU — verified Movie Central channel labels it full movie and states license from Artist View Entertainment. Runtime and embed availability not independently checked; pending, not counted.
- Power Play, OvJQwEN3dUA, https://www.youtube.com/watch?v=OvJQwEN3dUA — verified Movie Central channel states Good Deed license; tagged 90s movies, exclude from modern target pending release-year verification.
- Update 25 adds clear filters, explicit no-results state and disables empty selection. JavaScript syntax checked; browser/Discord playback not tested.
