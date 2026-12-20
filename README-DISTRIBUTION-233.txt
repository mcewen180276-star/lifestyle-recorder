FitTogether V2.3.3 / Web V7.2.3 — PUBLIC APK, PRIVATE ANDROID SOURCE
===============================================================

Your Android build repository remains PRIVATE:
https://github.com/mcewen180276-star/fitness-together

Your public website/Android downloads repository:
https://github.com/mcewen180276-star/lifestyle-recorder

Single invitation page:
https://mcewen180276-star.github.io/lifestyle-recorder/welcome.html

No Firebase update. No changes to health data, sync, messages, personal backups,
native storage, signing key/alias or application ID.

FIRST BUILD
1. Upload the Android patch ZIP to fitness-together and the web ZIP to
   lifestyle-recorder using your normal uploader. Keep existing other project
   files, signing secrets, and website path. No uninstall.
2. The normal Android GitHub Actions push build makes TWO artifact downloads:
   FitTogether-Android-V2.3.3 (usual signed app-release.apk)
   FitTogether-Public-APK-V2.3.3 (FitTogether.apk and its SHA-256 checksum)
3. Install the usual APK over the current version and test before sharing.
   Verify the profile, backup, login, Health Connect and messaging.

PUBLISH MANUALLY (NO ADDITIONAL SECRET)
4. In Actions, open the successful build Summary and download
   FitTogether-Public-APK-V2.3.3. Extract it once yourself. It contains the
   actual signed FitTogether.apk, already named correctly, and checksum.
5. Open:
   https://github.com/mcewen180276-star/lifestyle-recorder/releases/new
6. Choose/create the tag exactly: android-v2.3.3
   Target: default branch of lifestyle-recorder (usually main)
   Title: FitTogether Android V2.3.3
   Attach FitTogether.apk (and optionally FitTogether.apk.sha256).
   Publish a normal release, not a draft or pre-release.
7. Refresh welcome.html and test the Android APK download in an incognito
   browser without signing in to GitHub. Invite friends only after testing.
   Friends do not need to download a ZIP or have a GitHub account.

OPTIONAL ONE-TIME AUTOMATIC PUBLISHING
The built-in Actions token cannot write to a different repository. For this
optional feature create a fine-grained personal access token at:
https://github.com/settings/personal-access-tokens/new
Resource owner: mcewen180276-star
Repository access: Only select repositories -> lifestyle-recorder ONLY
Repository permissions: Contents -> Read and write (Metadata read is automatic).
Choose an expiration. Treat the token as a password; NEVER paste into chat,
source files, public repository, or the APK.
In PRIVATE fitness-together repository Settings > Secrets and variables >
Actions > Secrets > New repository secret:
Name: FT_PUBLIC_RELEASE_TOKEN
Value: the token. Save it directly in GitHub.
Then run Actions > Build FitTogether APK > Run workflow on the default branch,
tick "Publish signed APK to lifestyle-recorder", and run. The publish job
uploads only the verified APK and checksum, creates an android-vX.Y.Z tag ON
THE PUBLIC WEB REPO'S OWN BRANCH, and never copies private Android project
source or changes repository visibility. An existing tag is not overwritten.
For automatic publication on every future default-branch push, only after
testing, set repository variable FT_AUTO_PUBLIC_RELEASE = true; remove it to
stop auto publishing. Renew the narrowly scoped token when it expires.
Do not use the older FT_AUTO_PUBLISH variable for this version.

UPDATE CHECK
The web and Android versions now query only public lifestyle-recorder
GitHub releases. Android tags must be android-vX.Y.Z, contain FitTogether.apk,
and be published stable releases; the highest version among the most recent
100 releases is selected. Unrelated web releases, drafts and pre-releases are
ignored. Downloads open the exact expected public GitHub release URL. Normal
Android installation still applies (the app cannot silently install updates).
Android 2.3.2 and earlier must be updated manually once to 2.3.3.
There are no tokens or signing secrets embedded in either app.

VALIDATION
Public repository visibility verified via GitHub metadata. JavaScript,
workflow YAML and shell syntax passed. Mocked release checks, update and invite
routing, and mocked cross-repo publication passed. Native source, existing
Firebase rules, personal storage, backups, sync and friends code byte-identical
to V2.3.2. Real signed APK build, release and anonymous download must be tested
on your GitHub repositories; nothing has been published yet.
