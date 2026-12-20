FITTOGETHER V2.4.0 (Android) / V7.3.0 (web)
================================================
Communication and reliable updates

INSTALL / TEST FIRST
1. Upload the Android patch ZIP to PRIVATE fitness-together with the normal
   GitHub Uploader (merge/replace files, do not delete the rest of the project).
   Upload the web ZIP to PUBLIC lifestyle-recorder.
2. Let the signed Android build finish. Install the usual Android artifact over
   V2.3.3. Keep the app installed; do NOT uninstall or clear data.
   Package com.fittogether.tracker, original signing key, versionCode 51.
3. Check the existing saved profile, native storage, Health Connect, cloud login,
   backup and restore before sharing with anyone else.

NEW CONNECT TAB
Home | Log | Progress | Goals | Connect | More
Fitness & assessments now has a shortcut under More, not a removed feature.
Connect is the new dedicated communication area:
- Messages: inbox of accepted friends; opens the familiar private chat.
- Friends & requests: find, add, accept, invite, block and remove friends.
- Groups & shared challenges: group discussions, announcements and results.
- Notifications: recent detected messages, requests and new group challenges.
- Settings: device notification permission, quiet hours and conversation mutes.

Unread badges count conversations and pending requests (and unseen new challenge
alerts), not individual messages. Read state, notification history and alert
preferences are device-local and account-scoped; existing private chat history
is unchanged. While the app is open/visible, Connect refreshes once a minute
(and on manual refresh); the active chat retains its 25-second refresh.
Larger contact lists are checked in batches; alerts may be delayed. Internet
and Firebase authentication are required for communications. Mute and quiet
hours suppress system alerts, not unread counts. Message text is not placed
on lock screens. Web device alerts require browser support and permission,
and only detect events while the app is open/visible.

ANDROID PUSH WHILE CLOSED (OPTIONAL)
Native FCM client and an optional Firebase backend are prepared. This version
builds without Firebase Android config and works with in-app alerts immediately.
Actual closed-app push requires registering the existing Android package in the
existing fittogether-ccbf2 Firebase project and deploying the separate notification
server ZIP. Cloud Functions deployment requires Blaze billing; no billing or
deployment has been enabled by us. See the separate push setup ZIP for details.
No new Firestore rules are required; existing rules restrict users/{uid}/...
to that signed-in account. Do not weaken those rules. Push registration token
documents are private per account, separate from encrypted health backup.
Do not use a service account key in the app. Notification text stays generic.

HOW FRIENDS UPDATE
The app checks the public lifestyle-recorder releases (after launch and on
resume, with a six-hour interval unless manually checked). A newer stable
Android version shows on Home. Press Download & install update, approve Android's
installation prompts, and retain local data. Remind me tomorrow suppresses that
version's Home banner for 24 hours. More > Share & app updates > Check for updates
always allows a manual check. Web users refresh/reopen the same website.
Only stable android-vX.Y.Z releases containing exactly FitTogether.apk are
accepted; the release list is publicly accessible. The welcome page retains the
verified working V2.3.3 direct-download fallback if API discovery is unavailable.
No automatic installation without user approval.

PUBLISH V2.4.0 MANUALLY (UNTIL THE ONE-TIME AUTOMATION SETUP)
After testing your signed APK, download the Public APK artifact.
Create a release at https://github.com/mcewen180276-star/lifestyle-recorder/releases/new
Tag android-v2.4.0, target main, title FitTogether Android V2.4.0, attach the
actual FitTogether.apk (optional checksum), NOT the artifact ZIP. Publish a
stable release, not a draft or prerelease. The website and existing app detect
the newer public release. Test a logged-out welcome-page download.

AUTOMATE PUBLICATION (ONE-TIME)
1. https://github.com/settings/personal-access-tokens/new
   Fine-grained token, owner mcewen180276-star, ONLY select lifestyle-recorder.
   Contents: Read and write. Metadata: read (automatic). Set an expiry.
2. In PRIVATE fitness-together Settings > Secrets and variables > Actions >
   Secrets > New repository secret, name FT_PUBLIC_RELEASE_TOKEN. Paste the
   token into GitHub itself, NOT chat, source code or the public repo.
3. After your test, run Build FitTogether APK via Actions > Run workflow
   on the default branch and tick Publish signed APK to lifestyle-recorder.
   The job verifies signature/package, produces the public artifact, validates
   checksum, and publishes APK/checksum ONLY to the public repo. Existing tags
   aren't overwritten. Artifact names are based on the built version.
4. ONLY after successful manual test, set private repo Actions variable
   FT_AUTO_PUBLIC_RELEASE = true. Subsequent default-branch builds publish
   automatically. Remove the variable to disable auto publishing. A failed build
   never publishes; expired tokens need renewal. Keep signing secrets unchanged.

VALIDATION
Node syntax, mocked Connect message detection, read, mute, permission
registration, account separation and quiet hours passed. Release-selection unit
tests and workflow syntax checked. Existing health, backup and cloud core files
are unchanged. The local environment lacks a working browser executable and
Android SDK, so actual UI rendering, native APK compile/install, live Firebase
push and real GitHub publication still require device/CI testing. No files
have been uploaded to your repositories or Firebase by us.
