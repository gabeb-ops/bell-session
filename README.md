# Bell Session v1.8 Audio Hotfix

This is an **incremental update** for an existing v1.7 GitHub Pages installation. Do not delete other app files.

## Upload
Upload these six files to the **same repository root** as your existing `app.js` and `style.css`, replacing `index.html` and `sw.js`:
- `index.html`, `sw.js`, `sound-patch.js`
- `warm_wood.wav`, `soft_bell.wav`, `deep_gong.wav`

Do **not** remove `app.js`, `style.css`, `icon.svg`, or `manifest.webmanifest`.

Open your GitHub Pages site with `?v=18`, confirm header v1.8, then go to Settings. Select Warm woodblock, Soft bell, or Deep gong and click **Play selected chime**. The old Test chime button is also redirected to the new audio playback.

## Cause and changes
The old Web Audio function returned before sound was produced when the browser's AudioContext was suspended. This update plays real, local WAV assets using HTMLAudioElement, with no early `AudioContext.state` check. A playback failure is shown as a diagnostic message. Sounds are lower pitched and softer; completing a round remains silent.

## Limitations
Tested by JavaScript syntax and WAV file validation, not physical Edge playback. Edge may still restrict scheduled playback when locked or backgrounded. Ensure Edge site sound permission is allowed and media volume is nonzero. Existing local workout data is unchanged.
