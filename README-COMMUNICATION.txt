FitTogether — group communication
Android V2.3.0 (versionCode 47) / Web V7.2.0
=================================================

BEFORE TESTING MESSAGES
1. In Firebase console project fittogether-ccbf2, open Firestore Database > Rules.
2. Keep a copy of the currently published rules. If you have customized them,
   merge the new /groups/{g}/messages/{m} block rather than losing your changes.
   Otherwise paste the complete firestore-groups.rules file included here and
   press Publish. The provided rules retain every rule from the previous
   FitTogether Groups version and add the messages collection only.
3. Update both devices using the normal in-place update (do NOT uninstall).
   The Android ZIP is an overlay patch for the existing signed GitHub project;
   keep existing signing secrets and all other repository files. The web ZIP
   is the full website; update its existing host, retaining its URL/origin.
4. Go to More centre > Groups & messages. Open or create a group, invite the
   other account with the existing invite code, and select Messages &
   announcements. If using the same cloud account on both devices, you are
   shown as the same group member. A separate person should use their own
   account and display name.

NEW
- Private-to-group conversation, separate from personal encrypted cloud sync.
- Members can send messages; group admins can choose Admin announcement.
- Latest 30 messages, older history, refresh, date/time, sender name.
- Automatic refresh every 25 seconds while the latest conversation is visible;
  no polling of older pages, background push notifications or private DMs.
- Delete your messages; admins can delete any group message.
- Draft retained on send failure; retried sends reuse the message ID.
- Server timestamps; membership, author and admin permissions checked by
  Firestore rules; group members can read group history. Group messages are
  not end-to-end encrypted; avoid sharing sensitive health details.
- Personal storage, Health Connect, Samsung sync and backup logic unchanged
  from the respective Android V2.2.5 / Web V7.1.2 baselines.
- SDK, package identity and release signing settings unchanged on Android.

SMOKE TEST
A. Back up existing data locally/externally. Install over the current app.
B. Verify your existing profile remains after fully closing/reopening the app.
C. Send a message from a phone; open the same group on tablet or web. Refresh
   (or wait up to 25 seconds while viewing the latest messages).
D. If possible enroll a second account. Send a reply and admin announcement.
   Check a non-admin cannot create an admin announcement. Confirm an account
   outside the group has no access to its conversation.
E. Try airplane mode and a send; reconnect, retry and check no duplicate.
F. Verify existing challenges and backups still work.

VALIDATION
JavaScript syntax and mock Firestore/DOM checks passed for message send,
pagination, safe rendering, draft recovery, idempotent retry, deletion,
navigation and timer cleanup. Android native and cloud/backup source files
were verified byte-for-byte unchanged. The live Firestore project and signed
APK have not been tested from this environment; publish the rules and run
the normal GitHub Actions build before real-device testing.

Group refresh consumes Firestore document reads. The app only polls while
the latest chat page is open; monitor quota if many users chat for long periods.
