# POZO3D V15.3 — balance the homepage and clean Cabinet playback

Install over V15.2. Extract and upload the root HTML, CSS and JS files and the media folder into the existing repository root. Replace matching files. Do not remove any other media. Commit, wait for the GitHub Pages deployment and hard-refresh. The cleaned Cabinet video URL carries a new version to avoid replaying a cached copy.

## Changes
- Cabinet of Curiosities: the pause and red record/stop indicators were baked into the provided screen recording. The small control area was covered with matching clean background from the same frames, with no cropping or alteration to Guillermo and the cabinet. Same five-second reveal moment, same original framing, silent.
- Destiny 2: The Final Shape Reveal Trailer: a new five-second silent preview from the uploaded trailer (1:08–1:13), featuring the wall sequence.
- Homepage gallery now fills the screen with a fluid width and equal, modest side gutters. Two columns on normal displays, four at widths of 2200 CSS pixels or more, one on small screens. All covers remain 16:9 and evenly sized; personal cards stay static.
- All prior previews, covers, navigation, original project pages, Apple/BUCK private breakdowns and showreel stay unchanged.

The patch contains two video files: the cleaned Cabinet replacement and the new Final Shape preview. Existing Shōgun and the other V15/V15.2 videos must remain in the repository. Both new files are H.264 video-only 960×540 MP4s.

QC: inspected the control area at multiple points of the cleaned Cabinet clip, verified the Destiny clip selection and audio-free media streams, checked ZIP integrity and motion behavior using the simulated DOM. Live verification follows GitHub Pages deployment.
