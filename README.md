# Bell Session v1.10 countdown fix

This is an incremental patch for your existing v1.8/v1.9 app. Upload `index.html`, `sw.js`, and `countdown.js` to the GitHub Pages repository root, replacing `index.html` and `sw.js`. Leave all other app files in place. You can delete the obsolete `timer-patch.js` later, but do not delete `app.js`, `style.css`, `sound-patch.js`, WAVs, manifest or icon.

The previous v1.9 patch scheduled its change in a microtask during click capture. That could run before the existing Start handler created the workout. v1.10 waits until the Start handler finishes, then moves the timed workout start 10 seconds forward. The lime-green preparation display appears for timed workouts, without shortening workout duration. Untimed workouts begin immediately.

Open your deployed site with `?v=110`, confirm v1.10, then select ABF and start an EMOM. Do not clear site storage. Syntax checked, not physically tested in Edge.
