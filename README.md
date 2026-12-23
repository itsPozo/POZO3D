# POZO3D Website V8

## Upload to GitHub Pages
Extract this ZIP, then upload all extracted files to the root of the existing GitHub repository (not the ZIP itself or an enclosing folder). Replace the V7 files and commit. Keep the site published from the same branch and root.

## V8
- Preserves the fullscreen showreel, blue accents, seven homepage projects in the requested order, 39 professional and 62 personal projects.
- Keeps all 428 image references from the portfolio export, existing video references, project descriptions and breakdown links. Protected breakdowns link to ArtStation rather than exposing private content.
- Left-aligned cinematic project headings, responsive editorial still layouts, click-to-enlarge images, direct video links, and lazy image loading.
- Target includes both "It's in the Bag" and "It's in the Bag: Unique" video references, plus the original iSpot listing. Coca-Cola's existing YouTube link was confirmed to list the matching commercial.
- Cabinet of Curiosities uses a sourced Netflix promotional photograph of Guillermo del Toro beside the cabinet as the preferred hero, with a public editorial image and the original ArtStation stills as fallbacks. Promotional photography is attributed separately from John's project work.
- Image gallery requests original/4k versions before falling back to the existing ArtStation large and medium URLs. Card thumbnails prioritize the known large URLs for faster loading. The availability and resolution of each remote URL depend on the source server.

## Media status
The ZIP does **not** contain downloaded or AI-upscaled gallery images. Direct CDN retrieval was blocked in the build environment, and the raw Target video was not available for frame extraction. All pre-existing portfolio images remain unmodified. The new promotional still is linked remotely, not embedded or locally verified; fallback images are retained. Browser launch was unavailable in the build environment; JavaScript syntax, project counts, relative local dependencies and ZIP integrity were checked. Live image and video playback still need verification on GitHub Pages.

To use your own high-resolution files: put approved originals or extracted frames in `images/`, then specify their relative filenames in `media-overrides.js` by project ID and zero-based gallery index. No web server code is required.

## Media references
- Netflix: https://www.netflix.com/tr/title/80209229
- Target: https://www.youtube.com/watch?v=v8eMVjmzGQo
- Target Unique: https://www.youtube.com/watch?v=FJ23KZ_k2Zs
- Target iSpot: https://www.ispot.tv/ad/Swt_/target-its-in-the-bag-song-by-raye
- Coca-Cola: https://www.youtube.com/watch?v=CmkQ-TSqDsE

## V8.1 homepage fix
The seven requested professional projects and the four personal highlights are now hard-coded in the homepage HTML, each with its own image, title and clickable project page. The homepage no longer relies on the archive/gallery JavaScript for project cards, and thumbnails have an independent fallback loader. The Work navigation link now scrolls to the featured work directly. Upload all V8.1 files, including homepage.js, and refresh the deployed website. External image availability is still dependent on the source CDN; the cards remain visible even if an image fails.

## V8.2 personal project page cleanup
Personal project pages no longer display the Studio / Production / Role credits strip. Professional project credits, all homepage features, galleries, and links remain unchanged.

## V8.3 About section
Updated the biography to highlight over ten years of experience, artist team leadership and production pipeline setup experience at Synthesis AI. All other features and project content are unchanged.

## V8.4 homepage production covers
All seven professional homepage cards now use locally bundled, visually verified production cover images. They are in images/homepage/ and load from your GitHub Pages site without an external image server. The selected Netflix publicity image shows Guillermo del Toro beside the cabinet; the others are original video thumbnails. Five downloads are 1280x720, Netflix is 912x513, and Target is 640x480 (letterboxed; the 16:9 card crops the bars). These are unmodified source files, not AI-enhanced images. Wide feature cards now use 16:9 to preserve title artwork. Replace any image with an approved still of the same filename to update that homepage card without modifying code. See images/homepage/SOURCES.md for credits. All individual project galleries and personal work retain their V8.3 image and video references; those still depend on external sources.

## V8.5 homepage refinements
Replaced the Cabinet of Curiosities homepage cover with the user-supplied promotional WEBP artwork (700×394, unchanged). Moved the View all professional work link above the featured project cards, replacing the Selected work heading and removing the duplicate link below the cards. The film/advertising/games label and seven featured cards remain unchanged. All other project pages and portfolio contents are unchanged.

## V8.6 About / résumé page
New about.html page, linked from the About navigation on all pages. It incorporates the user's public ArtStation résumé page structure (bio, portrait, résumé, skill and software lists, reel and productions), with the latest two-page résumé's updated career history. The PDF is bundled at documents/John_Pozo_Resume.pdf and retains the original public contact information and project hyperlinks, with the earlier requested leadership, Synthesis AI pipeline, and Tundra description language updates. All production links lead to the relevant local project pages. The existing homepage About summary remains and now links to the full résumé.
