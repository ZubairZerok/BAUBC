# Case Studies · EP04 — জিটিএ সিক্স: একদিনে ৩৭৯ কোটি ডলার

> One video game, one day: **$3.79 billion** in day-one sales (Take-Two's estimate, 20 Nov 2026). That's more than ৳46,000 crore, about **1.5× the cost of the whole Padma Bridge**. Through রাফি, who was in class seven when GTA V came out in 2013 and now has a job, the reel explains the business behind it. Three ingredients: 13 years of patience despite two delays and share-price drops; hype that turned people into the advertising (trailer views of 9 crore+ and 47.5 crore); and pricing power ($79.99, yet 3.25 crore copies before launch). It ends with the long game: GTA V's 23 crore+ copies and its online mode turned one game into a whole business. Part of the club's **Tech & Business Week**.

| | |
|---|---|
| Preview (no voice yet) | `renders/BAUBC_CaseStudies_EP04_GTA6_PREVIEW_noVO_1080x1920_60fps.mp4` (music, SFX and subtitles, timed to an estimated voice clock) |
| Final | `renders/BAUBC_CaseStudies_EP04_GTA6_1080x1920_60fps.mp4` (made by the voice-swap command below) |
| Format | 1080×1920 · 60 fps · about 2 min · H.264 + AAC |
| Style | ALL 2D neon "vice-sunset" world: synthwave sun with godrays, neon skyline, a highway with sports cars, the Padma Bridge over a river with boats, records shattering, রাফি's room, a wall of phones, a neon game store with a pre-order queue, a disc tower → money pipe → business tower, an hourglass and a "শিক্ষা" banner. No header. Neon-purple end logo. **Original designs only: no Rockstar logos, characters or artwork.** |
| Facts | every number is in `docs/claims-ledger.md` with its source. On-screen source chips: Take-Two, Guinness, Rockstar, Padma Bridge Division |

## Add the voice-over (one command)

1. Generate the voice in ElevenLabs from `docs/vo-script-elevenlabs.md` (16 lines, with v3 tags).
2. Run:

```bash
python3 case-studies/ep04-gta-vi/audio/swap_voice.py path/to/voice.mp3
```

This finds every line in the recording, replaces the estimated timings, re-times every animation, subtitle, sound effect and the music, rebuilds the stems and renders the final video.

## Files

| path | |
|---|---|
| `src/lines.js` | the 16 voice lines (`say` = spoken, `cap` = subtitle, `hold` = pause after a scene) |
| `src/vo_timing.js` | line timings: **estimated** now (`audio/estimate_timing.py`), measured after the swap |
| `src/core.js` | voice clock (`S`, `Z`, `W`, `F`), neon palette, auto-subtitles |
| `src/art.js` | EP04 kit: synthwave sun, godrays, skyline, ocean, highway, car, money HUD, game box, Padma Bridge, phones, silhouettes, icons, hourglass, banner. Also reuses the ep02/ep03 kits |
| `src/scenes.js` | 7 chapters + logo (`theme: 'neon'`) |
| `audio/build_audio.py` | synthwave score (A minor), SFX, stems; the voice is optional until it arrives |
