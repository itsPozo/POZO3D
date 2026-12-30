# POZO3D — V18.1 email compose update

Install on top of the existing V18 repository. This is a small incremental patch.

- Homepage Email opens Gmail's blank compose screen in a new tab by default (To: pozoinc@gmail.com).
- A discreet chevron beside Email opens alternate choices: Gmail, Outlook/Hotmail, Outlook work/school, Yahoo Mail, or the device's default email app. There is also a copy-address fallback.
- After the visitor selects a provider, the site remembers that selection in the same browser when local storage is available. The main Email link then uses that provider, and the selection can always be changed via the chevron.
- The About page contact links use the same behavior.
- Subject and message are blank. No email is sent automatically.
- A visitor may need to sign in to their chosen webmail service. The site cannot detect a visitor's preferred webmail automatically, and third-party services may change compose behavior. Other email services can use the default mail handler or copy the address.

## Installation

Extract the ZIP. Upload all four site files to your existing repository root:
- index.html
- about.html
- email-contact.css
- email-contact.js

Replace the existing HTML files; the CSS and JS are new. This does not modify project files, videos, artwork, passwords, or V18 studio filters and navigation. Upload this README optionally. Commit to the main branch and wait for GitHub Pages to deploy. Refresh the page.

## QC

Verified HTML link parameters, blank subject/body, provider selection/persistence, default mail app fallback, copy action logic and menu dismissal in local automated checks. Live provider sign-in and a real browser rendering check have not been verified in this environment. Test the main Email link and the provider selector after deployment.
