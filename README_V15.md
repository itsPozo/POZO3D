# POZO3D V15 — professional motion previews

## Install over V14.1
1. Extract POZO3D_V15_Repository_Update.zip.
2. In the existing itsPozo/POZO3D repository, select Add file → Upload files.
3. Drag the extracted root-level files and the entire `media` folder into the uploader. Do not upload the ZIP itself or its enclosing folder. The resulting file path must be `media/project-previews/BavPq9.mp4`, for example.
4. Commit to your current publishing branch. Wait for the GitHub Pages deployment, then hard refresh (Ctrl+F5).

This is a small additive update. Replace index.html and professional.html, add professional-motion.js and professional-motion.css, add the six short MP4s, and optionally retain this README. Do not delete any previous files. No existing covers, private media, project pages, showreel, CNAME or DNS settings need to be changed.

## Changes
- Home: CHICAGO / CG ARTIST; STUDIO COLLABORATIONS.
- Home featured professional cards: one short, muted preview loops at a time when an eligible card is visible. Original covers remain the immediate fallback.
- Professional archive: one short preview plays on hover or keyboard focus and then returns to its cover. Studio/category filters still work.
- Pause previews control on the two professional grids; automatically static on mobile/touch, reduced-motion and data-saving settings. Video stops when a card scrolls out of view, the page is hidden or a dialog is open. Actual preview media is loaded only when needed.
- Existing personal cards stay static, including those on the homepage. All 43 personal project turntable players from V14.1 remain unchanged.

## Included media
All preview files are H.264 MP4, 960×540, approximately 3–4.5 seconds, with no audio track.
- VALORANT – UNITED TOGETHER (o09yaL)
- Target TV Spot 'It's in the Bag' (EYzZmq)
- Googlebook Is Here (QxWeqr)
- Prime | Santa Schwarzenegger (BavPq9)
- Look What You Can Zillow Now (V8BbAR; archive)
- Museum of Science Fiction Assets (WXoO8J; archive)

The first five clips are excerpts of the supplied SHOWREEL 2026_v5.00.mp4. The museum preview is from the existing public DeLorean turntable. Titles/credits in the source footage are preserved. Four homepage projects have motion previews; Destiny 2, Cabinet of Curiosities, Shōgun, Apple and other projects retain their existing cover where a suitable authorized clip is unavailable. Apple and BUCK protected breakdowns remain unchanged.

To add further previews, supply a short silent clip for the intended public project. Save the matching MP4 in media/project-previews/ with its exact project ID and add that ID to previewIds in professional-motion.js. Never add a protected project's private content to this public directory.

## QA
Syntax checks and simulated DOM tests passed for single playback, offscreen pause, hover/focus, filtering, disabled/reduced motion, locked IDs and fallback. Previous 101-project render and 43-turntable tests passed. All six files were visually checked for their matching project and verified to be video-only. Live browser playback must be checked after deploying (no usable Chromium executable in the build environment).
