# Hifz — Qur'an Study

A focused Qur'an memorization workspace by Salim Lenbay. Free, no accounts or paid services.

**[Open the live website →](https://salimtech1.github.io/Hifz/)**

## Features

- **Complete Qur'an:** all 114 surahs and 6,236 ayahs, exactly as provided by Tanzil. Search for a surah, jump to an ayah and continue from the last position.
- **Memorization:** read, cover, recite, reveal and self-check; adjustable Arabic type, light and dark themes.
- **Listen and repeat:** real recitations from Mishary Rashid Alafasy and Mahmoud Khalil Al-Husary, with single-ayah playback and 1, 3 or 5 repeats.
- **Private microphone recording:** opt in, record, replay and discard. Recording data is held only in memory, never persisted by Hifz.
- **Optional speech word comparison:** when supported, an installed on-device Arabic recognition model is preferred. A separate, explicit checkbox permits browser-provider recognition, which may transmit microphone audio. Word comparison is approximate, not a judgement of correct recitation, tajweed, pronunciation or vowel length. Manual self-check remains available.
- **Personal practice:** saved ayahs, due review queue, review scheduling and local-only progress. Existing Hifz progress is preserved.

## Screenshots

### Desktop study workspace
![Desktop Hifz workspace](docs/screenshots/desktop.png)

### Mobile study workspace
<img src="docs/screenshots/mobile.png" width="360" alt="Mobile Hifz workspace">

## Try locally

Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000. Serve via HTTPS (or localhost) for microphone access. Run `node test.mjs` for source and practice-logic integrity checks. The optional `test.py` runs browser smoke tests when Playwright is installed.

## Privacy and sources

No account or backend. Saved ayahs, preferences, practice schedule and position are stored under the same browser-local Hifz storage key. Microphone recordings are not stored, and are discarded when leaving the ayah or refreshing. Word-comparison transcripts are also not stored. For on-device speech, Hifz requests local processing only; the browser-provider speech service is a separate, optional deliberate action and subject to your browser's own policies. Audio playback makes requests to the streaming provider only when you select Listen; no recitation is hosted or persistently cached by Hifz. See [AlQuran Cloud terms](https://alquran.cloud/terms-and-conditions) for their privacy and educational streaming policy.

- **Text:** © Tanzil Project, [Tanzil](https://tanzil.net/), [text license](https://tanzil.net/docs/Text_License). The original downloaded Uthmani file, including notice, is unchanged (SHA-256 `aa0bf9278a177a12e6d9bef621ce37a1d24fa35168b5ae9c13ebcbe01e3686cf`). The separately rendered unnumbered opening basmala is preserved when present in the source. Comparison normalization is never used to display Qur'an text.
- **Surah metadata and recitation streaming:** [AlQuran Cloud](https://alquran.cloud/), Islamic Network; [public metadata API](https://api.alquran.cloud/v1/surah), [ayah CDN documentation](https://alquran.cloud/cdn). Educational streaming is permitted under their current terms. All recitations remain the copyright of the reciters and respective holders. No audio files are republished.
- **Arabic typeface:** Noto Naskh Arabic, SIL Open Font License included in `Noto-LICENSE.txt`.

Self-assessment and transcription cannot verify correct recitation; consult a qualified Qur'an teacher.
