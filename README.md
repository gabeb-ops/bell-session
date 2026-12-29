# Bell Session v1.4: inventory bug fix

## Confirmed root cause
The shared variable `f` was reassigned to the custom workout form after the kettlebell form listener was registered. When the listener ran, `f` was null, causing `Cannot read properties of null (reading querySelector)`.

## Fix
The inventory listener now closes over a dedicated constant `bellForm`, so subsequent form lookups cannot overwrite it. Dark mode/orange accents and existing storage key are preserved.

## Update
Upload all seven files to the root of the same GitHub Pages repository, replacing prior files. Open your site in Edge with `?v=14`, confirm the heading reads v1.4, then enter 24 for weight and 2 for quantity under Bells. Do not clear site storage.

This build has passed JavaScript syntax checks but has not been field-tested on Edge Android or Windows.
