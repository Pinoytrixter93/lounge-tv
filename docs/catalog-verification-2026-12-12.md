# Catalog verification queue — 2026-12-12

Do not publish candidates as playable until full duration, distributor authorization, embedding and US playback are checked. Discord desktop/mobile playback is a separate gate. Public links are not member-only access.

| Candidate | Exact YouTube ID | Evidence | Status |
|---|---|---|---|
| Wrong Place, Wrong Time (2021) | VgVBBBN-eYQ | https://www.youtube.com/watch?v=VgVBBBN-eYQ — verified Movie Central channel describes full movie and license from Uncork'd Entertainment | Publisher claim checked; runtime, embed and Discord playback pending |
| Recognize (2012) | DBitjBTBoPg | https://www.youtube.com/watch?v=DBitjBTBoPg — prior report identifies Movie Central and Bruder Releasing | Prior report only; recheck source, runtime and embed |
| Power Play | OvJQwEN3dUA | https://www.youtube.com/watch?v=OvJQwEN3dUA — Movie Central describes full movie and Good Deed license | Hold: release year uncertain; runtime and embed pending |
| Star Wreck: In the Pirkinning (2005) | RHAPXlVq5lk | https://www.youtube.com/watch?v=RHAPXlVq5lk — Energia Productions official full feature, CC BY-NC-ND; runtime approximately 103 min (https://www.justwatch.com/us/movie/star-wreck-in-the-pirkinning) | Candidate only; noncommercial unmodified use with attribution; API embed, US playback, audio, resolution and Discord pending |
| Valkaama (2010 final release) | gpFCi5C7vjA | https://www.youtube.com/watch?v=gpFCi5C7vjA — upload credits CC BY-SA 3.0; producer license https://www.valkaama.com/index.php?page=valkaama | Candidate only; exact cut, runtime, attribution, US embed, resolution and playback pending; alternate ID 4CDHiTs_YCA held to avoid duplicate title |

| The Cosmonaut (2013) | Zmd7MdxbGfw | https://www.youtube.com/watch?v=Zmd7MdxbGfw — third-party upload; producer release confirmation https://thecosmonaut.org/blog/ and license statement https://thecosmonaut.org/creative-commons/; CC case study https://wiki.creativecommons.org/index.php?title=Case_Studies%2FEl_Cosmonauta | Candidate only: reported film runtime 93 min, exact upload duration and license scope pending; test permitted embed, US playback, audio, resolution and Discord before promotion |

None of these IDs appear in the eight modern movie entries in index.html at Update 28. Do not count these as additions. Next check: publisher metadata, duration, allowed embed in US, then actual playback in Discord. Reject unavailable or non-embeddable sources; do not proxy around restrictions.

Baseline: 8 listed modern films, 5 anime selections, 5 external sports links, zero confirmed live channels. Existing playback verification remains outstanding. Paid YouTube TV is excluded under the zero-cost requirement. GitHub Pages deployment could not be checked on this run.

## Scout first run — Dec 12, 2026

Evidence: https://github.com/Pinoytrixter93/lounge-tv/actions/runs/48949864996 ; artifact 16606740496, downloaded and inspected. Three of three public, API embeddable, US-region eligible, HD (exact resolution unknown). No rights or playback assertion from API.

| ID | Runtime | Views | Publisher | Disposition |
|---|---|---:|---|---|
| DBitjBTBoPg | 1:33:11 | 564134 | Movie Central | Metadata pass; publisher license recheck and playback pending |
| OvJQwEN3dUA | 1:20:09 | 2285812 | Movie Central | Metadata pass; release year and playback pending |
| VgVBBBN-eYQ | 1:20:46 | 901942 | Movie Central | Metadata pass; publisher license claim previously checked; playback pending |

All three require startup, seeking, buffering, audio sync, resolution and Discord desktop/mobile tests. No catalog additions yet. Tester run https://github.com/Pinoytrixter93/lounge-tv/actions/runs/48950242953 passed both desktop and mobile smoke tests in 1.6 seconds (test execution only, excludes installation). External requests deliberately blocked; no playback evidence. No measured manual timing baseline. Next: test candidate embeds using permitted player; audit existing eight IDs in Scout as separate cohort. Do not count this artifact twice.

## Dec 13 — independent feature playback evidence

Sita Sings the Blues (2008), soundtrack-edited Wikimedia copy: https://commons.wikimedia.org/wiki/File:Sita_Sings_the_Blues.webm (rights record to recheck before catalog promotion); exact media locator https://commons.wikimedia.org/wiki/Special:FilePath/Sita_Sings_the_Blues.webm. Tester run https://github.com/Pinoytrixter93/lounge-tv/actions/runs/49107041592 job 151057924616, artifact 16672529637: feature probe passed, duration 4891.222 seconds, 1280x720, playback advanced to 3.0072 seconds and midpoint seek condition passed. Muted Chrome sample only; audio sync, sustained buffering, mobile, Discord and final rights review pending. Not a catalog addition. YouTube control timed out; all 11 catalog/queue IDs inconclusive (three error 150, eight timeouts). Do not reject titles based on this run. Native route is now demonstrated for a feature-length sample; prioritize independent licensed sources and avoid repeated YouTube-only retries. Existing eight listings unchanged.
