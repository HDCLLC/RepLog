# RepLog 1.1 — Techrep

Meeting notes for iPhone and Mac, hosted on GitHub Pages. This is the updated existing v1 app, with the supplied Techrep logo, padded app icons, a responsive desktop layout, and backward-compatible local records and JSON backups. No cloud sync has been added.

## Update your existing GitHub Pages app

1. In the app copy that contains your notes, open Settings and choose Export backup. Save the JSON somewhere safe. Repeat on each device that has its own notes.
2. Extract RepLog-v1.1-Mac-iPhone.zip. Upload all files inside the extracted folder to the root of your existing RepLog repository, replacing matching files. The repository root must contain index.html directly, rather than a nested folder. Do not upload backup JSON files, meeting notes, or the ZIP itself.
3. Keep the existing repository name, Pages URL, and deployment folder. This app keeps the original `replog-v1` storage key and record format. Existing notes in the same browser/app storage should remain available. A different browser, installed app, domain, or GitHub account will not automatically inherit those notes.
4. In GitHub Settings > Pages, keep Deploy from a branch, your existing branch (usually main), and / (root). Wait for the deployment to finish, then open the published HTTPS address online.
5. Close and reopen RepLog, then reload if necessary. Check Settings for “RepLog 1.1”. An already open page can show the old version until reopened/refreshed. Do not clear website data to force an update.
6. Check a saved meeting, then test offline use. If you are missing records, export any notes in this app copy before restoring a backup.

For a first deployment, create a separate repository named RepLog, upload these files at its root, enable GitHub Pages as above, and use the HTTPS address GitHub provides. No build step, dependencies, account login inside the app, or paid hosting are needed.

## Install on Mac

Requires macOS Sonoma 14 or later for Safari Add to Dock.

1. Open the published GitHub Pages URL in Safari.
2. Choose File > Add to Dock, or Share > Add to Dock.
3. Name it RepLog and click Add.
4. Open RepLog from the Dock while online once so its app files can cache.
5. If you already entered notes in Safari, export from Safari and import inside the Dock app. Safari and its Dock web app have separate website data. Do not assume your notes copied across.
6. Resize the window. Wide windows use left navigation, a two-column dealer log, and a side-by-side meeting form. Narrow windows use the phone layout.

If the Dock keeps an older icon, use RepLog > Settings in the Mac app, click its icon, and select the included icon-512.png. Export a backup before removing or reinstalling an app.

Apple instructions: https://support.apple.com/en-us/104996

## Install on iPhone

1. Open the published GitHub Pages URL in Safari.
2. Tap Share (inside More if your Safari layout puts it there).
3. Choose Add to Home Screen. If offered, leave Open as Web App enabled.
4. Name it RepLog and tap Add.
5. Launch from the Home Screen while online once, then test in Airplane Mode. The phone layout retains the bottom Dealer log / New meeting buttons and large completion targets.
6. If your existing notes are in a different Safari/app copy, export from that copy and import in the installed one. Keep the original backup until you confirm the records arrived.

Apple instructions: https://support.apple.com/en-az/guide/iphone/iphea86e5236/26/ios/26

## Local storage and manual transfers

Mac and iPhone keep SEPARATE local databases. They do not sync, even with the same Apple ID or GitHub Pages address. Safari, other browsers, browser profiles, and installed app copies may also have separate storage. Use one chosen app copy on each device.

Notes are saved automatically after a company is entered. Meetings stay organized by dealer and newest meeting date. Completion can be toggled directly from the dealer log. Search, open/completed filters, dealer autocomplete, multiple manufacturers, editable manufacturers, and edit/delete remain available.

Meeting records stay in localStorage; the app does not upload them to GitHub or another server. GitHub serves the public app files. There is no login, analytics, cloud database, or automatic device sync. Local records and exported JSON backups are not encrypted by the app.

To transfer notes:

1. On the source device, choose Settings > Export backup.
2. Transfer that JSON privately, for example using AirDrop or your chosen Files location.
3. On the destination device, export its current notes first.
4. In Settings, choose an import method, then Choose RepLog JSON backup.
5. Review and confirm the import. Check the dealer log afterward; search/filter selections can hide imported meetings.

Import methods:

- Merge: adds meetings with IDs that do not already exist. Keeps the destination's existing version, notes, completion, and date when IDs match. Adds manufacturer names. Re-importing the same records does not duplicate them. This does NOT resolve competing edits or propagate deletions. Independently created meetings have different IDs and will both remain, even if their text matches.
- Replace: replaces ALL current meetings and manufacturer settings with the selected backup. Use this for a full restore or when deliberately making the destination match the source. Destination-only records will be removed. Export both devices first.

V1 backups remain compatible. Exported backups keep the original v1 schema. Invalid backup files and duplicate IDs are rejected before a write; a canceled import leaves current data unchanged. A failed restore write leaves the previously saved local data intact.

Export after important meetings and before updates, imports, removing an app, or replacing a device. Clearing website data or browser storage can erase records; a changed site address can make old records inaccessible. Offline files can also be removed by the operating system. Keep backups outside the app and never commit them to a public repository.

## Offline behavior and future updates

Open each installed app online once to cache its files. Thereafter, cached app files and local notes support offline viewing and editing. First installation, GitHub deployment, and downloading updates require connectivity. Backup export/import is local.

All asset paths are relative, supporting a GitHub Pages project path such as /RepLog/. The service worker caches a complete release, with cache version `replog-v1.1`. Future code changes must use a new cache version in sw.js; keep the local data key `replog-v1` to preserve stored notes. Close/reopen and refresh online after deploying updates.

## Verification

See TESTING.txt. Browser checks covered the desktop and phone-sized layouts, saving/reload, completion, filters/search, export, merge, and offline reload with the server stopped. Twelve regression checks covered backup and old-data compatibility. Real iPhone Home Screen installation, macOS Dock installation, and the live GitHub deployment still need an on-device check.
