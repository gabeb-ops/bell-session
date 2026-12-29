## Appearance
Dark charcoal background, orange buttons and timer, high-contrast light text. The dark theme is always enabled, regardless of system appearance. The kettlebell inventory fix from v1.1 is included.

# Bell Session v1.2 — dark mode and orange accents

Fixed inventory addition by using a secure-context-independent ID generator. The previous release used `crypto.randomUUID()` directly, which can fail when the app is opened from a local file or an insecure context. The app now uses `crypto.randomUUID()` when available and a fallback otherwise.

## Install / update
Extract the ZIP and upload **all five application files** to the root of your GitHub Pages repository, replacing the old files. In GitHub: Settings > Pages > Deploy from branch > main > /(root). Reopen the site online to update the offline cache. If an old installed copy persists, close it and reopen while online. **Do not clear browser site data or uninstall before exporting your workout backup.**

## Test
Bells > enter 24 kg and quantity 2 > Add kettlebells. Confirm the inventory shows 24 kg × 2 and the available pairs list includes 24 + 24 kg. Then visit Train and confirm the pair is selectable. Test adding a single 16 kg bell for a mixed pair.

## Caveats
This is a beta; not tested on physical devices. ABF is an inspired template, not the official schedule. Data is local and does not sync. Export a backup in Settings. This update preserves the existing `bell-session-state-v1` local storage key.
