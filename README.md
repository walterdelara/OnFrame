# OnFrame

Every frame matters.

A client-side personal video player with local playback, subtitles and a media queue. No video uploads or video storage server.

## Run
Open `index.html` in a compatible browser, or deploy as a static website. No installation or build step.

## Vercel
Import the GitHub repository. Choose Other as framework, repository root as root directory, no build or install command, and `.` as output directory. Use a consistent HTTPS production URL for folder permission testing.

## Limitations
Persistent folder access depends on browser support and permission. Hosted application files require internet to load unless cached; local video playback is independent of network speed. No service worker or PWA support added in this branding release.

## V1.6 — Media access
New visitors without a saved queue see an optional media-access dialog. Existing users can open it from Menu → Media access. Supported browsers open their native read-only folder picker. Other browsers offer temporary file selection; Restore videos lets the user reselect the original files and match saved queue entries by filename, size and last-modified time. Files that have changed may need to be imported again using Quick Play. No video bytes are persisted. Existing browser storage keys are retained. Permission duration is controlled by the browser.

Validation: all JavaScript files passed Node syntax checks. Seven targeted checks passed in isolated Chromium with network requests blocked (unsupported/supported prompt, skip, reopen, initial queue, reselected file order and paused state, and no uncaught page errors). Folder permission and browser-restart behavior were not independently tested for this release; the supported API branch was simulated. No PWA changes in this release.

## V1.6.1 — UI cleanup and Resume Player
- Profile popovers use the same smoked-black glass as player menus, with the active profile checkmark using the theme accent. Popovers are positioned outside the header blur context.
- Resume Player is always visible on Home. It prefers the most recently watched video; when the file is available it resumes playback. If the file is unavailable, it opens Media Access, which can reconnect a saved folder or offer temporary selection. Browser autoplay rules can still require pressing Play. Quick Play remains paused on initial import.
- Removed manual playlist JSON import/export controls; automatic metadata and read-only folder handle storage are unchanged.
- Long subtitle filenames are clipped with an ellipsis in both track selectors; the full filename remains available in the select options and tooltip.
- Keyboard shortcut guide is now in Settings → Keyboard. Existing shortcut customization remains.

Validation: 22 targeted assertions passed across two isolated Chromium runs with external network requests blocked, including real generated WebM playback, resume of the second queue item at its saved position, and simulated file reselection in saved order. The native picker was simulated for the reselection test. JavaScript syntax, local references and ZIP integrity checked separately. Direct file:// navigation is blocked by the testing environment; actual Brave and Edge persistent permission behavior after deploying this version remains unverified. No video bytes are saved; no PWA or backend was added.

### V1.6.2 — Profile navigation and settings
- The header's hamburger is replaced with an initials avatar. Its menu contains the current profile and Settings, with profile switching and creation available from the profile row.
- Settings → Media access contains Media access, Restore videos, and Forget authorized folder (when a folder reference exists).
- Keyboard settings now contain View shortcuts and Edit shortcuts tabs; existing key bindings and persistence are retained.
- Settings controls, spacing and scrollbars are normalized; basic playback controls precede advanced segment tools.
- Existing storage keys and runtime dependencies are unchanged.
- Testing: isolated Chromium with all network requests blocked; 47 targeted checks (including 24 layout checks across three viewport widths), generated local video playback/resume and keyboard editing passed. JavaScript syntax and ZIP integrity checked. Real browser folder-permission persistence, direct file:// launch, Vercel deployment, and comprehensive regressions were not tested in this update.
