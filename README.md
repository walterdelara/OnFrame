# OnFrame

Every frame matters.

A client-side personal video player with local playback, subtitles and a media queue. No video uploads or video storage server.

## Run
Open `index.html` in a compatible browser, or deploy as a static website. No installation or build step.

## Vercel
Import the GitHub repository. Choose Other as framework, repository root as root directory, no build or install command, and `.` as output directory. Use a consistent HTTPS production URL for folder permission testing.

## Limitations
Persistent folder access depends on browser support and permission. Hosted application files require internet to load unless cached; local video playback is independent of network speed. No service worker or PWA support added in this branding release.
