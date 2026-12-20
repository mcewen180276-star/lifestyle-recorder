FitTogether Connected — Android 2.1.0 / Web 7.0
=================================================

INSTALL / UPDATE
Android: This is an OVERLAY PATCH for your existing FitTogether Android GitHub
repository. Extract at the repository root, replacing the same-named files;
keep all other files, including the root Gradle configuration, icons and
existing assets. Include .github/workflows/build.yml. Run the Build
FitTogether APK workflow. Download and install its signed release APK OVER
your installed app, not after uninstalling. Application ID remains
com.fittogether.tracker; versionCode 39, existing PKCS12 signing secrets and
alias unchanged. Back up first, as usual.

Web: Extract and upload all files to the existing GitHub Pages repository,
replacing old files. Keep the same HTTPS URL / origin to keep current local
data. Reload after deployment. A service worker caches the static app shell
after a successful online load; only same-origin app files are cached, never
Firebase requests. Cloud sync requires HTTPS (or the Android app).

CONNECT YOUR DEVICES
1. On the device with your most complete records, open More > Cloud account.
2. Select your own local profile. Create an account using your email address
   and an account password, or sign in to an existing FitTogether account.
3. The app automatically tests Firebase using a random, non-health test
   record; it checks owner read/write and unauthorized read/write denials
   and removes the test record. Retry using Test connection if necessary.
4. For the first upload, create and repeat a separate cloud encryption
   passphrase of at least 12 characters. Save it somewhere safe. The account
   password and the encryption passphrase are DIFFERENT things. A password
   reset cannot unlock data if the cloud passphrase is lost.
5. Tap Upload selected profile and confirm the explicit upload.
6. On the second device, open More > Cloud account, sign in using the SAME
   account and unlock using the SAME cloud passphrase. Tap Download into
   selected profile (the prior device copy is kept in local Recovery), or
   Download as separate profile to retain its current profile unchanged.
7. Tap Sync now. Auto sync is enabled by default while signed in, unlocked,
   online and the app is open. Local edits are debounced by about 20 seconds;
   new cloud copies are checked about every 90 seconds. No background sync
   while the app is closed. Sign in and unlock again after a full restart.
8. Log a small, non-sensitive test item on one device, sync, then sync the
   second and verify it appears exactly once. Edit or delete the test item
   and sync both again. Once confirmed, use normally.

CONFLICTS AND RECOVERY
Each synced record collection is a snapshot, not an append-only import.
If the device and server both changed from the same base revision, uploads
stop and an explicit conflict choice is offered. Use cloud keeps the local
copy in Recovery; Use device keeps the cloud copy in Recovery before
replacing the server. Download as separate profile keeps both on the device
and moves this account's link to the downloaded profile. Automatic merging
of divergent histories is intentionally NOT enabled. Recovery copies stay
locally; restore one into a separate profile or export a JSON file from
Cloud account > Local recovery. The separate existing encrypted native
backup remains available under Settings. Signing out or disconnecting does
not erase your local profile or the current cloud copy. Do not uninstall
to update.

DATA AND PRIVACY
Only the explicitly selected profile is sent. The synced fields include
profile/units, weights, meals, favourites, shopping/recipe data, assessments,
measurements, activity/classes, sleep/water journal entries, challenges and
their results, goals, recovery and imported Health Connect/Samsung Health
data with their existing source IDs. Photos, AI/API credentials, device
health access permissions, local backup settings and other local-only
preferences are not uploaded. The Firebase API key in the client config is
a public client identifier, not a service account credential.
The app uses Firebase Email/Password Authentication and Firestore REST.
The snapshot is encrypted on the device using AES-GCM with a key derived
from the user passphrase (PBKDF2-SHA-256, random 16-byte salt, 310000 rounds).
Secrets remain in session memory; the cloud contains encrypted chunks,
random revision and manifest metadata. A full app restart locks the session.
Each snapshot is committed atomically with a manifest revision precondition;
the previous cloud snapshot is replaced only if the revision still matches.
The implementation caps ciphertext at 5 MiB, raw profile at 40 MiB.
Web localStorage capacity can be lower, especially with extensive health
history; a restore that exceeds storage fails rather than silently truncates.
The cloud is not a substitute for local backups. Project administrators can
manage/delete cloud documents; losing the passphrase means the encrypted
copy cannot be read. Shared groups, messaging, shared challenges and
in-app cloud account/data deletion are not included in this first release.

FIREBASE SETUP
The existing fittogether-ccbf2 project configuration is embedded. Enable
Email/Password Authentication and a default Standard Firestore database.
Use published owner-only rules (not test mode):
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /{document=**} { allow read, write: if false; }
  }
}
Do not use open/test rules. The app's checks are a basic safety check,
not a comprehensive independent security audit. Spark project quotas apply.

VERIFICATION
Cloud transport and app sync controller tested in a Node VM with mock
Firebase, fake local storage and IndexedDB: first upload, second device
download, wrong passphrase, two-way edit, conflict detection, recovery,
device/profile isolation, session reauthentication, insecure rules
refusal, large multi-chunk snapshot and stale-revision rejection passed.
All packaged JavaScript and extracted inline JavaScript passed node --check.
The actual installed Android APK, real Firebase endpoints, browser UI,
service worker offline load and device-specific health imports need live
testing. No actual user health data or credentials were uploaded in testing.
The existing Android GitHub repo and signing key are necessary to produce
the final signed APK; this archive is the incremental source patch.
