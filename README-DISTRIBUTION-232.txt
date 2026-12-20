FitTogether V2.3.2 / Web V7.2.2 — SHARE AND UPDATES
==================================================

Configured for the repository names supplied by Mike:
Android: https://github.com/mcewen180276-star/fitness-together
Web:     https://github.com/mcewen180276-star/lifestyle-recorder
Expected GitHub Pages welcome address:
https://mcewen180276-star.github.io/lifestyle-recorder/welcome.html

The URLs have been configured but the repositories/Pages deployment could not
be independently accessed during this build. Check the Pages address in
Settings > Pages, and verify the welcome link in an incognito browser after
publishing. If you use a custom domain, edit webBase in both copies of
distribution232-config.js before rebuilding. No Firebase rules change.

FIRST, UPDATE PRIVATELY
1. Back up your existing data. Upload the complete Android patch ZIP over the
   existing fitness-together repository using your usual uploader. Keep the
   existing repository files, permanent signing key and GitHub secrets.
2. The usual push-triggered build still runs and uploads the signed artifact.
   Download and install it over your existing APK; do not uninstall.
   Verify your profile, sync, health records, friends and backup all work.
3. Upload the complete web ZIP to lifestyle-recorder, replacing the site files
   at the same GitHub Pages location. Keep the same web origin and app URL so
   local data remains in place. Open /welcome.html on the published website.

THEN MAKE THE APK DOWNLOAD AVAILABLE
4. Your Android repository must have publicly accessible Releases for friends
   to download without signing in. If it is private, do not change visibility
   without first reviewing its contents. Contact us to set up a separate public
   APK download location instead. The build will not publish when private.
5. After testing, open the Android repository > Actions > Build FitTogether APK
   > Run workflow. Select the default branch and enable publish_release.
   This builds and verifies the usual signed APK, then publishes a versioned
   GitHub Release containing FitTogether.apk and FitTogether.apk.sha256.
   It never replaces existing versioned releases.
6. Open /welcome.html again. It should show Download Android V2.3.2. Test the
   link in a private/incognito browser without a GitHub login.
7. Share the welcome page from More > Share & app updates > Share FitTogether.
   To include your personal friend invitation use Friends & private messages >
   Invite a friend; the welcome page shows the username, and web users get it
   prefilled. Android users copy the name into Friends after installation.

OPTIONAL: AUTOMATIC PUBLIC RELEASES
After private testing, you can opt in to automatic publishing on default-branch
pushes. Android GitHub repo > Settings > Secrets and variables > Actions >
Variables > New repository variable:
  Name:  FT_AUTO_PUBLISH
  Value: true
Remove this variable to return to private/test artifact builds. Keep bumping
versionName and versionCode for subsequent releases. The build workflow verifies
the APK signature, package and interface versions before a release is made.
Do not set the publishing variable until you are ready for every new default
branch version to be publicly downloadable.

UPDATE EXPERIENCE
Android checks the GitHub public release metadata after launch and on returning
to the app when the previous check is at least 6 hours old. A manual check works
under More > Share & app updates. Updates are not installed silently: they open
the verified expected GitHub APK asset URL in the browser for download and
normal Android installation. The welcome page also checks for the latest actual
published APK and shows an honest unavailable message if there is no release.
The web app keeps its existing PWA cache; opening/refreshing the site loads the
latest published web files. User passwords, passphrases, notes and health data
are never included in the release check or sharing links.

TESTS
Mocked HTTP/DOM tests passed for release version comparison, download asset
validation, unpublished/private release handling, invitation routing and native
share callback. All JavaScript syntax, workflow YAML and shell syntax checked.
Verified existing cloud scripts, backups, rules, app ID and signing untouched;
native MainActivity adds only the text-share bridge. GitHub Actions build,
actual Android installation, public release and Pages URLs remain to be tested.
