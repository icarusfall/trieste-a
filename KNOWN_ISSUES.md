# Known issues

## Not verified
- **No human has played it from start to finish.** The full playthroughs were done by an autopilot that skips through text. It needs about 15 minutes of game time for the patient route and 8 for the haunting. With reading and wandering I estimate 20-30 minutes for the first, but **the haunting route probably comes in under 20**.
- **Nobody has listened to the audio.** Music and voices were checked for level and by spectrogram only. Tunes, mix and loop points may need work.
- **Tested in Chromium on one Windows laptop only.** Not Firefox, Safari, other graphics cards or touch screens.
- **The languages have had no native reader.** Triestine, Slovene, Macedonian and German lines may contain mistakes.

## Weak
- **Voices are synthetic babble**, not speech. Each character has a pitch and rhythm, but nobody says words.
- **Faces barely act.** Mouths move and heads turn; there are no expressions.
- **City blocks repeat.** Façades come from a few generators, and only the café and the pawnshop counter have interiors.
- **The camera can crowd Neda** in narrow alleys and against walls.
- **Passers-by share a few bodies.** They step round each other, but some still walk through the set pieces, such as the school line, the wedding or the men with the window.
- **The background crowd cannot be talked to.** They shout, react to the wind and are otherwise scenery.
- **Thin evidence for some subjects.** Searches for Küstenland police uniform, dock workers and period pawnshops failed, so those designs are from general knowledge. See `references/SOURCES.md`.
- **On the haunting route the returning lie is staged:** Tonin always carries it to Joyce. On the other route it travels through the gossip simulation.
- **Café chairs are not solid**, though the tables are.

## Performance
Measured at 1920x1080 in headed Chromium. Renderer for every figure: `ANGLE (NVIDIA, NVIDIA GeForce RTX 2080 Super with Max-Q Design (0x00001ED3) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

| Place | 144 Hz vsync | vsync off |
|---|---|---|
| Title screen | 115 fps | 99 fps |
| Caffè San Marco | 106 fps | 101 fps |
| Corso | 116 fps | 112 fps |
| Piazza Grande, full gust | 88 fps | 87 fps |
| Riva and Molo | 134 fps | 129 fps |
| Ponte Rosso | 111 fps | 113 fps |
| Old town | 130 fps | 134 fps |
| Typed page | 144 fps | 486 fps |

- **The lively city costs about half the headroom.** Round 1 ran at 202-321 fps with vsync off. The limit is now the processor: up to about 500 draw calls a frame. A slower machine will feel it.
- **A stall of 0.2-0.4 s** still appears about once per session, usually at the first full gust on the piazza, and another of up to 0.3 s can fall on the first frame of play. No shader is linked and no texture loaded at that moment. In profiling the time went on a single draw call, using a different, already compiled shader each run. That suggests the graphics driver re-optimising shaders, but it is not proven.
- On an emulated 50 Mbps line the title screen was usable after 5.1 s (3.8 s in round 1) and the player was walking after 6.0 s, prologue cards skipped. The live Vercel address was not timed.
