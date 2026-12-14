# Redline 3.2

The game streams seven MP3 previews on demand across four engine families. No MP3s are bundled. For self-hosting run `node audio/recordings.mjs` from the game directory with Node 18+ and publish audio/ including the updated packs.json and recordings/. A custom six-loop pack takes precedence. Shared audio and synthesis are fallbacks. A network error can be retried by toggling Hybrid off and back on.

## Recording credits

The game trims, normalizes, crossfades and pitch-shifts these sounds. Model names identify donor recordings. RPM mix points are estimates. Keep the in-game credits when distributing.

- I4, BMW 120d, GiocoSound, CC0. [Idle](https://freesound.org/people/GiocoSound/sounds/401552/), [low](https://freesound.org/people/GiocoSound/sounds/401556/), [medium](https://freesound.org/people/GiocoSound/sounds/401555/), [high](https://freesound.org/people/GiocoSound/sounds/401551/).
- V6 including G35, [Sports Car Idling - Exhaust](https://freesound.org/people/EvanBoyerman/sounds/754777/) by EvanBoyerman, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 3.2 VTEC.
- H4, [WRX - Exhaust sounds](https://freesound.org/people/ulose2piranha/sounds/273334/) by ulose2piranha, CC0.
- V8, [v8 engine rev.wav](https://freesound.org/people/overmedium/sounds/651534/) by overmedium, CC0.

H4, V6 and V8 use a steady section at low revs and fade to synthesis by 2500 RPM. The I4 uses four separate takes. Other engines use the shared set below.

## Shared fallback

Upload index.html and audio/ to the same GitHub Pages directory. Settings → Rev engine starts loading on first use. Rev again after the recording status appears. Hybrid uses a shared set of pitch-shifted CC0 loops plus engine synthesis. Synth only turns recordings off.

Shared source https://opengameart.org/content/racing-car-engine-sound-loops
Mirror https://github.com/yashimosh/border-run/tree/main/public/sfx/engine

Optional self-hosting with Node 18 or newer

From the game folder run `node audio/cache.mjs` before publishing. Upload the updated audio folder. Otherwise the browser requests the shared WAVs from jsDelivr with GitHub as backup. If neither loads, synth remains playable. File previews opened without a web server skip local packs.

For your own licensed recordings place six steady, trimmed loops named 900.wav, 1800.wav, 3000.wav, 4400.wav, 6000.wav and 7600.wav in audio/engines/vq35/ and add "vq35":"wav" to packs.json inside the braces. Each filename represents its recorded RPM. The same scheme supports mp3 and ogg. Keys include vq35, vr38, i3, i4, i5, i6, v6, v8, flat8, v10, v12, rotary, h4 and h6. Add -turbo or -sc for installed forced induction. The game tries the specific combination, base model, engine family and shared bank in order. Swaps ignore the original model.
