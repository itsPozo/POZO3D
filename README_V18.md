# POZO3D — V18 repository update

V18 repackages the functional fixes delivered in V17.4 and changes the homepage and Professional Work script cache versions to V18. It is an incremental repository update, not a complete backup.

## Changes
- Homepage footer: remove the redundant Get in touch link and use Email ↗, LinkedIn ↗, and ArtStation ↗. Email opens a message addressed to pozoinc@gmail.com.
- Professional Work: remove the All studios dropdown, including an inline fallback for older cached script behavior. Studio collaboration names still filter the work; clicking the same studio again resets that filter. Search and category filters still combine.
- Homepage Work navigation: go directly to professional.html rather than scrolling to featured projects.
- Keep existing personal work, covers, videos, breakdowns, and passwords as-is.

## Installation
1. Extract this ZIP.
2. Upload index.html, professional.html, script.js, and navigation.js directly to the root of the existing POZO3D GitHub repository, replacing the old files. Upload this README optionally.
3. Leave the existing assets, encrypted breakdown media, CNAME, and all other files in place.
4. Commit to main when ready. Wait for the new GitHub Pages deployment to succeed, then hard-refresh the homepage and Professional Work.

The new version does not repair a GitHub Actions queue that is stuck or out of sync. If run #36 is still blocking deployment, GitHub Support may need to clear it before V18 can publish. Do not unpublish Pages or alter DNS to install this patch.
