# Bell Session v1.0

A free, offline-first, session-based kettlebell training progressive web app (PWA) for Android and iPad.

## Publish on GitHub Pages
1. Create a public GitHub repository, e.g. `bell-session`.
2. Extract this ZIP and upload **all files at the repository root** (not the enclosing folder).
3. In repository **Settings > Pages**, choose **Deploy from a branch**, branch **main**, folder **/(root)**, then Save.
4. Visit `https://YOUR-USERNAME.github.io/bell-session/` once published (allow several minutes).
5. Android: Chrome menu > **Install app** (or Add to Home screen). iPad: Safari > Share/Page menu > **Add to Home Screen** > **Open as Web App**.
6. Open it once while online, then test in airplane mode. Data stays in browser storage; export backups under Settings.

## Included
- DFW: 14-session five-week sequence including a light day and press retest; alternating double clean & press / front squat with 30-minute density timer.
- ABF-inspired: 24-session, eight-week template alternating ABC complexes and press ladders. **Not an exact reproduction of Dan John's copyrighted program or a validated official schedule.** Consult your own book for exact prescriptions. ABC is 2 cleans, 1 press, 3 squats per round.
- Custom single-movement workout builder; guided set counting and elapsed/countdown timer.
- Session-based progression, repeat previous session, restart cycle, local inventory with mixed-weight pairs, kg/lb conversions, history, JSON backup/restore, CSV export, optional audio cue.

## Important limitations
- No cloud sync. Export a JSON backup regularly; deleting site data or uninstalling may remove training records.
- Browser timers are based on wall-clock elapsed time, but background audio cannot be guaranteed on Android/iPad.
- Offline support starts after the service worker successfully installs while online.
- This is an initial functional version; it has not been field-tested on physical Android/iPad devices.
- The custom builder is single-movement and simple repetition-pattern based. Advanced multi-block programming is future work.
- The ABF template is deliberately marked *inspired*; don't mistake it for the official eight-week program.
- DFW progression is based on the public StrongFirst article: https://www.strongfirst.com/dry-fighting-weight/

## Privacy
No accounts, remote API, analytics, or workout-data upload. The host serves only static files. Local data is stored in localStorage in this release.
