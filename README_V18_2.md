# POZO3D — V18.2 Showreel update

V18.2 updates the homepage's existing Showreel 2024 references to the newly supplied 2026 Vimeo reel (1258864588). The new muted autoplay background and Play Showreel modal use the same reel. The modal title is Showreel 2026 and the external fallback link opens the new Vimeo video.

The homepage has a 1920×1080 local fallback cover using the clean Amazon holiday shot previously supplied by John. It matches a shot in the latest saved reel; when the existing background-motion toggle turns off the iframe, on mobile where the background iframe is hidden, and for reduced motion, the cover remains visible. No new motion or layout changes were made.

## Install

Extract the archive and upload the individual files and the images folder into the existing POZO3D repository root. Replace index.html and script.js; maintain the directory path images/reel/showreel-2026-cover.webp. The two email-contact files are unchanged from V18.1 and included so the homepage contact links have their dependencies. README is optional. Leave all other files in place.

Commit to main, wait for GitHub Pages deployment, and hard refresh the homepage. Test background playback, Play Showreel, Vimeo link, Pause background, and mobile. Vimeo must permit playback/embedding on pozo3d.com. Live Vimeo availability and embed permissions were not verified.
