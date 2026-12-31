# POZO3D — V18.2.2 Navigation polish

The homepage navigation is fully transparent with no bottom line, gradient, or blur while the page is at the top. The header becomes solid dark immediately on scrolling and returns to transparent at the top. The mobile menu remains dark when opened for readability. Other pages retain their existing headers.

Removed the redundant Reel link from the main navigation across the home, professional, personal, about, project and breakdown templates. Play Showreel remains on the homepage, and the new Vimeo reel and frosted cover are retained.

## Install
This patch is based on V18.2.1. Extract the ZIP and upload its files to the existing repository root (preserve the images/reel subfolder). It changes only navigation markup/styles and navigation.js. The cover is included unchanged. Do not remove any media, existing scripts, passwords, DNS records or protected breakdown assets.

Wait for the GitHub Pages deployment to succeed and then hard refresh. Check the homepage at the very top, scroll down slightly, return to top, and open the mobile menu. The remaining Work, Personal, About, and Contact links stay in place.
