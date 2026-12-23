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
- **Passers-by share a few bodies**, and people sometimes pass through each other.
- **Thin evidence for some subjects.** Searches for Küstenland police uniform, dock workers and period pawnshops failed, so those designs are from general knowledge. See `references/SOURCES.md`.
- **On the haunting route the returning lie is staged:** Tonin always carries it to Joyce. On the other route it travels through the gossip simulation.
- **Café chairs are not solid**, though the tables are.

## Performance
Measured at 1920x1080 in headed Chromium. Renderer for every figure: `ANGLE (NVIDIA, NVIDIA GeForce RTX 2080 Super with Max-Q Design (0x00001ED3) Direct3D11 vs_5_0 ps_5_0, D3D11)`.

| Place | 144 Hz vsync | vsync off |
|---|---|---|
| Title screen | 144 fps | 321 fps |
| Caffè San Marco | 142 fps | 211 fps |
| Corso | 144 fps | 251 fps |
| Piazza Grande, full gust | 135 fps | 202 fps |
| Riva and Molo | 144 fps | 258 fps |
| Ponte Rosso | 144 fps | 217 fps |
| Old town | 144 fps | 218 fps |
| Typed page | 144 fps | 787 fps |

- **An unexplained stall of about 0.2-0.3 s** appears once in most runs at the first full gust on the piazza. No new shaders or textures load at that moment, and a browser trace did not catch it.
- On an emulated 50 Mbps line the title screen was usable after 3.8 s and the player was walking after 4.6 s, prologue cards skipped. The live Vercel address was not timed.
