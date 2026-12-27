# Versions

- The app has a version, `version` in `package.json`, and a `CHANGELOG.md` with its notes.
- Raise it as part of each merge to `master`, once per merge, after updating from `master`: patch for a fix, minor for something new, major for a redesign. Not when no user could notice the change.
- Add on top of `CHANGELOG.md` a title such as `## 1.4.0 - 2026-12-27`, then a few lines saying what changes for the user. `/api/health` shows them to anyone: no secret, no name, no detail about a security flaw.
- The CI creates the `v1.4.0` tag and the GitHub release. Never tag by hand.
