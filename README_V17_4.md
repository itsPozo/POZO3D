# POZO3D — V17.4 navigation and contact cleanup

This patch includes the V17.3 studio filter fix. Install on your existing V17.2 or V17.3 repo, or later if you have not made other homepage or professional-page edits.

Extract the ZIP, upload the four website files directly to the existing repository root, **replacing** their old copies: index.html, professional.html, script.js, and navigation.js. Do not upload the ZIP itself or nest the files in a new folder. Keep the rest of the repository, including images, motion previews, the private breakdown assets and CNAME. Commit the update and wait for the GitHub Pages deployment to finish. Then hard refresh the home and professional pages (or open them in a private browser window). A README upload is optional.

* Homepage footer: one Email ↗ mailto link to pozoinc@gmail.com, followed by LinkedIn and ArtStation. No duplicate contact link.
* Homepage Work navigation goes directly to professional.html, like Personal. The homepage Scroll to Explore link still scrolls to the featured work.
* Studio names remain the studio filter. Select a studio, then click it again to clear the selection. Combined search and category filtering remains intact.
* No dropdown is created in the new gallery script. An inline CSS fallback also hides the dropdown on the professional page if an old cached script creates it. Script URL version numbers are updated to 17.4.
* Homepage selected projects, project media, watch links, protected breakdowns, personal gallery and mobile navigation remain unchanged.

If the dropdown is still visible after the deployment, check that professional.html at the repository root contains the new 17.4 script references and inline fallback. Confirm the Pages deployment includes the commit with the new files.


V17.4 deployment refresh.

