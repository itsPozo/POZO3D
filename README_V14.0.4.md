# POZO3D V14.0.4 — uniform still galleries + audited cumulative repository patch

This update preserves V14: studio collaborations, studio filtering, sticky navigation, existing project covers, original media, encrypted private breakdowns, and current domain. Only the homepage, project pages and breakdown presentation receive additive changes.

## Consistent production stills and project galleries
All project-page and breakdown stills (professional, personal, public breakdowns, unlocked protected breakdowns and the added AT&T photo gallery) use equally sized 16:9 preview frames in a two-column grid, capped at a 1120px gallery width. Portrait and wide artwork are fitted inside the frames without cropping or stretching; the original image is still available by clicking. An unpaired image in an image-only gallery stays the same size and is centered. Mobile uses one column. Project covers, banners, videos, Sketchfab embeds, captions, original image sources and password protection are unchanged. Separate breakdown pages use the same still-frame sizing; any interleaved video or text retains a full-width row. No image files need to be reuploaded for the sizing fix.

## Ralph and the Candy Button
The project now includes eight credited preview/watch cards matching the original ArtStation asset order, the retained original commercial, and the retained Peppermint Sketchfab model with attribution. External YouTube thumbnails are used only as visual previews, with a text watch link fallback; clips open at their original URLs. The cut car and pigeon animation notes are preserved.

## Full portfolio audit follow-up
All 101 original/live project IDs and gallery counts were cross-checked. This update retains the exact still-image and Sketchfab references and public/private breakdown behavior. Can Project gets four correctly named visual watch cards and accurately credited Sketchfab models. Walmart Essence Festival now labels the three existing Vimeo clips Mind, Body and Soul. WHOLLY Guacamole retains the first original clip and uses the verified Bruiser link instead of an old mismatched player. Harley-Davidson source links get readable model names. Amazon’s original presentation link is labeled.

## Install
1. Extract the ZIP.
2. Upload the extracted root files and the included `images` folder to the root of your existing itsPozo/POZO3D repository. Do not upload the ZIP or an enclosing version folder. Existing folders and their files remain in place. Commit the changes.
3. Wait for GitHub Pages to deploy, then hard refresh your browser (Ctrl+F5).
4. The homepage will show VALORANT beside Apple. New video watch links use exact URLs from the original portfolio. Existing video players are unchanged; ArtStation-native clips link to the original project (not temporary player URLs).

## Add AT&T Fiber breakdown photos
1. In the repository, open `images/project-media/9NYbGW/breakdown/`.
2. Choose **Add file → Upload files**, select the approved photos, then commit.
3. Use filenames such as `01-final-render.jpg`, `02-clay-render.png`, `03-wireframe.webp`, `04-material-closeup.jpg`.
4. The project automatically displays a clickable, full-size image gallery in natural filename order after the Pages deployment. No editing HTML or JavaScript. If no images exist, the section stays hidden.
5. Only add material approved for public display. This folder is not password protected; the repository is public.

All clips observed and the corresponding actions are recorded in VIDEO_AUDIT_V14.0.1.md. The documentation files are optional to upload. The existing README.md can remain in place.

This is cumulative: install this ZIP instead of V14.0.1, or overwrite the matching files if V14.0.1 was already installed. The existing site files, covers and protected content are not replaced.

V14.0.4 replaces V14.0.1, V14.0.2 and V14.0.3; the current deployed V14 remains unmodified until you upload these files.
