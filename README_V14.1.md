# POZO3D V14.1 — native personal turntables and clean project banners

## Install over V14.0.4
Extract the ZIP and upload the five extracted files to the root of the existing itsPozo/POZO3D GitHub repository, replacing matching files. Do not upload the ZIP or an enclosing directory. Commit; after GitHub Pages deploys, hard-refresh with Ctrl+F5.

No video or photo uploads, no CNAME change, and no password or encrypted-media changes are needed.

## Improvements
- All 43 original ArtStation-hosted MP4 clips from 23 personal projects now have inline, muted, loopable video players with original posters, play/pause and fullscreen controls. Players load the clip only when needed, and one turntable pauses when another starts. The personal gallery remains responsive with consistent 16:9 previews; one unpaired clip is centered.
- Both M9 clips (pistol and magazine) are present, with original MP4 source variants when available.
- The original artwork banner is left clear; its actual project heading now sits below it, left-aligned and capped at 40px. The existing title and studio/year are still present. Professional and personal pages, including protected cover-only pages, use this same layout.
- All existing images, titles, video links, Sketchfab, homepage, studio filters, navigation, still gallery sizing, protected breakdowns and AT&T photo folder behavior remain unchanged.

## Media hosting
The 43 original silent MP4s are referenced directly on ArtStation's public CDN using their observed source and poster URLs; they are not copied into the repository. This avoids browser-upload limits and avoids expiring embedded-player signatures. If ArtStation later blocks or changes a URL, the player provides a retry and an original-project link. The original source link remains beneath the group of videos. External YouTube/Vimeo references are unchanged; this release is specifically for native ArtStation uploads in the personal portfolio.

## QA
All 23 project IDs and 43 source counts match the recorded original ArtStation video inventory. JavaScript syntax checks and a simulated DOM test verified all video configurations, original links, fallback behavior and banner title placement. Existing protected-page checks, professional media and gallery behavior passed regression checks. The original M9 magazine player was observed to have loaded 2560×1440 video. Full inline playback on the deployed domain still needs to be checked after upload, since the production site's code is not changed by this ZIP.
