# POZO3D — V17 repository update

Install over your current V16 GitHub Pages site. Extract this ZIP, upload all five extracted files to the root of the existing repository, replace project.html when prompted, and commit. Keep every other repository file, directory and the CNAME. Refresh the site after deployment.

No image or video upload is necessary. The two new code files are additive and loaded only on individual project pages. The existing homepage motion, professional and personal archive covers, About recommendations, contact mailto links, project galleries, Sketchfab, and protected breakdowns are preserved.

## Video fixes

All 101 live project pages (39 professional and 62 personal) were inspected on December 28, 2026. The affected projects' original ArtStation players were checked for precise video IDs and native source/poster URLs. V17 adds fifteen Watch players to twelve professional pages, consolidating link-only "More videos" into WATCH while retaining existing videos.

- Six original YouTube references now play inline.
- Eight original professional clips hosted on the artist's ArtStation now have native controls, poster images, no autoplay, lazy/on-demand media loading, and original-project fallback links.
- The Coors Light case-study video from collaborating studio UNIT9 has been added, clearly labeled as a campaign case study rather than claiming it is the exact original Mill spot.
- Ralph and the Candy Button (8 clips) and Can Project (4 clips): the existing asset breakdown cards now play their verified clips in place when clicked, with source links and credits kept intact. No video loads from those cards before clicking.
- The 43 existing personal silent videos across 23 projects and three locally hosted Museum turntables stay as they are.

## Clean personal detail banners

Four title-bearing cover images found during review of all 62 personal covers are replaced **only on the opened project detail pages**, using the original clean ArtStation render or turntable poster. M14 Rifle, Beretta M9, Aliens Power Loader and Fidget Cube. The archive thumbnails and the actual HTML project title below the banner are unchanged. There is a fallback to the previous cover if the clean image cannot be loaded.

## QA and limitations

The project detail source and all 101 live pages were audited. The original source clip IDs and the four new banner images were individually checked. JavaScript syntax and simulated DOM tests passed for 12 professional Watch fixes, 12 click-to-play cards, four clean banners including fallback, three protected projects, and existing turntables/asset captions. The previous V14.1 regression tests also pass. New player playback from the deployed domain must be verified after the GitHub Pages update; provider embedding/availability restrictions may still require the source link.

See V17_VIDEO_AUDIT.md for exact project and source details.
