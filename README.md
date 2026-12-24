# POZO3D V14 — Design and navigation refinement
Upload only the extracted contents of this ZIP to the root of your existing GitHub repository (main). Replace the existing HTML/CSS/JS files. Commit and wait for Pages deployment, then hard-refresh.

Do not re-upload or move existing image/video/cover/private media folders, portfolio-data.js, media-overrides.js, breakdown-data.js, breakdown.js, documents, or CNAME. The current live V13.2 Museum videos and V13.3 encrypted breakdown paths remain in place.

- Studio Collaborations: compact monochrome text wordmarks as approved in the preview; click a name or choose the studio dropdown. Search and category filtering combine with the studio selection. The dropdown lists organizations with matching portfolio projects, not employers with no portfolio entries.
- Featured professional projects first, followed by the remaining projects in their former order.
- Existing project credits retained, with Mill offices and historical Apple collaborations aligned with the résumé; Apple filter also matches Apple client work through XYZ and BUCK.
- Smaller archive headings, no redundant portfolio label or archive-level ArtStation links; project-level source links retained.
- Protected project indicators, quieter hover treatment, generic role/empty project heading cleanup.
- Sticky navigation for all pages; transparent over the home reel and dark/translucent on scroll; compact mobile menu with keyboard dismissal.

No images, videos, passwords, encrypted data, protected loader, or domain settings are replaced by this update. The design uses text wordmarks, not official logo artwork.

## Protected and public media
V13.3's existing encrypted loader uses AES-256-GCM and PBKDF2-SHA256; the 27 encrypted stills remain at their current batch paths. The 40 local public breakdown stills and three original Museum MP4s remain unchanged. Client-side encryption is not server-side access control; use a strong unique passphrase and share only authorized materials.

## Checks
JavaScript syntax, 101 gallery entries, featured order, studio/category/search filters, locked project handling, Museum players, navigation scroll and mobile-menu behavior passed local logic tests. HTML dependencies and the live repository media paths were verified. Real-browser visual testing and final deployment remain to be checked after upload.
