# Bell Session v1.3 — Edge inventory repair

- Inventory submit no longer relies on FormData or crypto.randomUUID. It reads the weight and quantity inputs directly, validates both, and displays an explicit error if adding fails.
- Dark charcoal/orange theme retained.
- Visible v1.3 label in app header.
- Service worker updated to network-first with a new cache version.
- Same localStorage key as v1.1 and v1.2, so existing data is preserved on the same browser and origin.

## Update
Upload all application files to your existing GitHub Pages repository, replacing prior files. Wait for deployment. Open the hosted URL in Edge with `?v=13`, confirm the header shows v1.3, then try Bells > weight 24 > quantity 2 > Add kettlebells.

Do not clear site data or uninstall before exporting a backup. If the app still shows an older version, check the GitHub repository's `index.html` and the deployed URL.

## Notes
This is a beta; not tested on physical Edge Android. ABF is an inspired template, not the official eight-week schedule. Data is local and not automatically synced.
