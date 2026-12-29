# Bell Session v1.9: 10-second pre-workout countdown

Incremental update for an existing v1.8 GitHub Pages deployment. Upload `index.html`, `sw.js`, and `timer-patch.js` to the same repository root, replacing the first two. Keep all other existing files, including `app.js`, `style.css`, `sound-patch.js`, and the three WAV files.

For timed workouts, pressing Start displays a large lime-green 10-second countdown before the workout timer starts. Workout duration is not shortened. The EMOM minute cue is suppressed during preparation and plays when the timed segment begins (subject to browser audio policy). Untimed workouts start immediately. During the countdown, logging and pause controls are disabled; Discard remains available.

After deployment, open your site with `?v=19` and verify the header shows v1.9. Do not clear site storage. This is a beta update, syntax checked but not physically tested in Edge.
