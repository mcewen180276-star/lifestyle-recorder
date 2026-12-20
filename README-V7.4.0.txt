FitTogether Android V2.5.0 — group management

IMPORTANT: Publish the complete V2.5 replacement Firestore rules first.
Open Firebase Console for the existing fittogether-ccbf2 project, Firestore
Database > Rules. Replace the entire editor with firestore-groups.rules
(or the standalone FitTogether-Firebase-V2.5-rules.txt). Review and Publish.
Do not paste it into Realtime Database or Storage rules. Keep your existing
Firebase project and all user records. This assumes the earlier FitTogether
V2.4 rules; if you added unrelated custom rules, merge/review those first.
The new rules allow only a verified group owner to close the group; narrowly
allow cleanup of that group's documents and links; and allow a member to
remove their own submitted result. Active groups, existing private account
data and direct friend messaging still have the prior access model.

Upload this Android ZIP to PRIVATE fitness-together on main. Merge/replace
files as before, not a new project. The working automatic public-release
workflow is unchanged except for version verification and release notes.
VersionCode 53, versionName 2.5.0, package com.fittogether.tracker. Continue
using the same permanent signing key. Never uninstall or clear data.
Upload the web companion ZIP to PUBLIC lifestyle-recorder. Refresh after
GitHub Pages redeploys. No tokens, signing keys or personal data in these ZIPs.

GROUP DELETION
Connect > Groups & shared challenges > your group > Manage group > Delete
group. Only the owner sees the control. The app confirms before closing it.
The group document becomes a minimal closed marker (owner ID and deleted
flag, no group name) that prevents invitation-code reuse. Messages, shared
challenge results, challenge definitions, membership records and current
members' group links are removed in bounded batches. Firestore does not
automatically delete child collections when a parent is removed.
If cleaning is interrupted, the owner keeps their link and can open it
again to choose Finish group deletion. A member with a stale link (for
example, removed previously) can choose Remove from my list. Personal
profiles, private messages, workout histories, backups and personal
challenges are not deleted. Previously copied or viewed group messages
cannot be recalled; members may see their old screen until refreshing.

GROUP SUPPORT
Daily check-in opens a draft; the member must press Send. Group challenges
show private-to-group submissions, progress to the target and total
submitted amounts. Existing weekly/monthly/daily frequencies still work.
New activity challenges may show an optional leaderboard; weight-loss
leaderboards are not shown in the new clients. Sharing a result is explicit;
members can withdraw their own current-period shared result. Older clients
may retain earlier presentation of already-shared information, so encourage
users to update.

NOTIFICATIONS
Existing foreground/in-app notification code is retained. Actual closed-app
push still requires registering/configuring the Android app in Firebase and
deploying the trusted optional notification backend (Blaze billing may
incur charges). The optional V2.5 backend includes the closed-group guard.
Nothing is deployed or billed automatically.

TEST
Try a disposable group with two test accounts. Confirm the non-owner has
Leave group but not Delete group. Cancel an owner deletion first, then confirm
deletion; ensure the other member cannot reopen it, an old invitation code
fails, and personal records and other groups remain. If interrupted, retry
using Finish group deletion. Test two-way messages and Health Connect as before.
Mocked tests and JavaScript/workflow syntax checks passed. Live Firebase
rules deployment, signed Android compilation and actual devices are not
verified in this environment.
