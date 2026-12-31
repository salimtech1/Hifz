# Hifz

A quiet, mobile-first Qur'an memorization companion, built as a static website by Salim Lenbay.

**[Open the live website →](https://salimtech1.github.io/Hifz/)**

## Screenshots

### Desktop — study an ayah

![Hifz desktop view: Al-Ikhlas with surah selection and cover-text practice](docs/screenshots/desktop.png)

### Mobile — the same practice experience

<img src="docs/screenshots/mobile.png" width="340" alt="Hifz narrow-screen mobile layout, with Arabic text and practice controls">

## Features

* Study Al-Fatihah and all of Juz' Amma (38 surahs).
* Read, cover, recite, reveal and self-check. No microphone or automatic judging.
* Review difficult ayahs after ten minutes and remembered ayahs at increasing intervals.
* Local-only progress, no accounts or paid services.
* Exact Qur'an text from Tanzil, with a source link and full original copyright and license notice retained in the downloaded text. The unnumbered prefatory basmala is displayed separately when present in the Tanzil source; no verse characters are edited. Recitation links go to Quran.com.
* Self-assessment cannot verify recitation; consult a qualified Qur'an teacher.

## Use locally

Run `python3 -m http.server 8000` in this directory and visit http://localhost:8000. No build needed.

## Source and licensing

Quran text © Tanzil Project, source [Tanzil](https://tanzil.net/), [license](https://tanzil.net/docs/Text_License). The source file is verbatim. Its terms prohibit changes to the text and require attribution. Noto Naskh Arabic font is provided separately under the SIL Open Font License included in Noto-LICENSE.txt. The third-party material is not relicensed by this project. No audio files or AI-generated scripture are distributed.

No backend. Browser localStorage is scoped to the site's origin. Exporting or clearing browser data is not necessary; the app's reset button clears only its own saved progress.
