# ituramobileapk

Public download site for the IturaRx patient app, served by GitHub Pages.

- `index.html`: download page; links the latest release APK.
- `version.js`: reads the latest release tag from the GitHub API and shows it on the download page, so it updates with each release.
- `invite.html`: where patient invitation emails link to. It opens the app via `iturarx://app/accept-invitation?email=…&code=…`, or offers the download. The email and code travel in the URL fragment (`#email=…&code=…`), so they never reach the server.
- `assets/itura-logo.png`: the logo the invitation email loads.

When the apps are listed in the stores, update the store links in `invite.js` (`CONFIG`) and `PATIENT_APP_ANDROID_URL` / `PATIENT_APP_IOS_URL` in the notification service.
