# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.1] - 2026-12-31

### Added

- SKILL.md: how to update an `npx skills` install, for Codex and other agents

## [1.3.0] - 2026-12-31

### Added

- Claude Code plugin install: `/plugin marketplace add digitalsamba/digital-samba-skill`, then `/plugin install digital-samba@digitalsamba`. Existing submodule and manual installs keep working unchanged
- SKILL.md: how to update a plugin install

### Changed

- SKILL.md: the version check reads the `VERSION` file next to SKILL.md, so it works for every install method

## [1.2.15] - 2026-12-31

### Added

- SKILL.md: reminder to check which environment a developer key belongs to before the first API call
- SDK `url` option: documented that `http://` URLs are silently broken, because the SDK prepends `https://`

### Fixed

- `PATCH /api/v1`: listed the 32 room settings it does not accept, and removed `max_participants` from its example
- `tags` can only be set when a room is created; `PATCH /api/v1/rooms/{room}` was documented as accepting it
- "Testing SDK Events" Playwright example could never pass: it now reads `DSPayload.type` and polls for `roomJoined`
- SDK calls before `connected`: audio, video, toolbar, topbar, layout, captions, virtual background and frame mute calls made before the iframe loads do take effect; they were documented as doing nothing
- Quick start JWT now sets `exp`

## [1.2.14] - 2026-12-21

### Changed

- SDK reference version bumped to 0.0.60, which has no public API changes. It fixes the connect handshake: frame-event listeners, UI callbacks and tile actions registered between iframe load and `connected` are no longer dropped, and the instance is already marked connected when `connected` and `'*'` handlers run
- `removeFrameEventListener()`: documented that the iframe listener stays attached until the last handler for that event and target is removed (before 0.0.60, removing one handler detached them all)

## [1.2.13] - 2026-12-07

### Added

- Participant Bans section: `GET /api/v1/bans`, `GET /api/v1/rooms/{room}/bans`, `DELETE /api/v1/bans/{ban}`; bans apply team-wide and only active bans are listed
- Log and RTC stats exports: `GET /api/v1/sessions/{session}/logs` (zip of per-connection logs), `GET /api/v1/participants/{participant}/logs` (with `level` and `message` filters), `GET /api/v1/participants/{participant}/rtcstats` (after the session ends); shared 30 requests/minute limit
- Library file objects: `status`, `thumbnail_url` and `preview_url` fields (signed, expiring URLs)
- SDK 0.0.59: `transcriptionFailed` event (per-speaker `{ type, user }` or no payload for whole-room failure), with a handler example in patterns.md

### Fixed

- `recordingFailed` has no payload; it was documented as `{ error }`

## [1.2.12] - 2026-12-01

### Added

- "Destructive Operations" section in SKILL.md: which calls permanently delete data, confirm with the user before any delete, prefer the narrowest call, leave the delete flags off unless asked

### Changed

- `DELETE /api/v1/rooms/{room}`: documented the optional `delete_resources`, `delete_history` and `delete_library` flags, soft vs permanent deletion, and that participants in a live session are kicked
- `DELETE /api/v1/rooms` by tag: returns `202` and deletes asynchronously; rooms are deleted permanently with their sessions, participants, roles and permissions
- Room and session `/resources` deletes now list exactly what is permanently removed; added an irreversibility note above the room delete endpoints

## [1.2.11] - 2026-11-29

### Security

- Webhook handler examples (Node and Python) now exit at startup if `DS_WEBHOOK_TOKEN` is unset, instead of falling back to a known default token
- Node example no longer prints the configured token in its startup instructions (placeholder shown instead)
- Both examples cap request bodies at 1 MB (413 above that); the Node example authenticates before reading the body
- Both examples log event names and IDs only, no longer participant names or raw payloads of unhandled events

## [1.2.10] - 2026-11-23

### Added

- `GET /api/v1/recordings/{recording}/captions` — download a recording's captions as WebVTT (default) or SRT, built from stored transcripts (`transcription_store_enabled`); breakout recordings not supported
- `always_show_names_on_tiles_enabled` room setting — show participant names on tiles at all times, not only on hover
- Poll options accept and return `correct` to mark correct answers (a `single` poll keeps only the first; options sent without `correct` keep their mark)

### Changed

- E2EE: documented what is unavailable while it is on (polls, Q&A incl. upvoting, shared notes, transcription/captions, telephony, WHIP; REST chat sending and chat export), that recording/restreaming still work with E2EE suspended while recording, and that Content Library files are not encrypted; affected settings now say "Incompatible with E2EE"
- `whiteboard_enabled` is now supported in E2EE rooms (encrypted, transient content)

## [1.2.9] - 2026-11-10

### Added

- `GET /api/v1/system-checks/{supportId}` — fetch a system check report (`verdict`, `network.turnReachable`, detected cameras) by the support ID the user got from the check; kept 30 days by default, `404` `no_results` until uploaded

### Changed

- Session summary documents the `FAILED` status: the request after a failure returns `FAILED`, the next one starts a new attempt under a new `job_id`

## [1.2.8] - 2026-10-27

### Added

- `timezone` query parameter on the chat, Q&A, polls, quizzes and room/session transcript export endpoints — IANA timezone for times in `txt`/`csv`/`pdf` output (defaults to UTC; JSON stays UTC)

## [1.2.7] - 2026-10-12

### Added

- `hide_tiles_in_recordings_roles` room setting — limits `hide_tiles_in_recordings_enabled` to the listed roles (IDs or names); an empty list hides nobody and switches the feature off
- SDK `addRecordingBookmark(bookmark)` (embedded SDK 0.0.58) — bookmarks the current moment of the recording in progress, with its preconditions and `appError` codes

### Changed

- `language` / `languages` list the expanded set of UI languages (`bg-BG`, `ca-ES`, `da-DK`, `fi-FI`, `fr-FR`, `nb-NO`, `sv-SE`, `tr-TR` added); `language` must also be among `languages`
- `e2ee_enabled` and `max_participants` note the plan's `max_e2ee_participants` cap while E2EE is on
- `virtual_backgrounds_v2_enabled` notes that it requires hardware graphics acceleration
- SDK reference version bumped to 0.0.58

## [1.2.6] - 2026-09-29

### Added

- `PATCH /api/v1/rooms/{room}/participants/{participant}` — changes the `role` (name or UUID) of a participant who is currently in the room; the new role takes effect live, without the participant rejoining
- Usage section — `GET /api/v1/usage` reports participation minutes used in the current billing period against the plan limit (`null` limit and percentage on unlimited plans), the same figure the usage alert emails are based on
- Alert Recipients section — `GET`/`POST /api/v1/alert-recipients` and `PATCH`/`DELETE /api/v1/alert-recipients/{alertRecipient}` manage extra addresses that receive usage and limit alert emails alongside the team owner
- `date_start` / `date_end` on `GET /api/v1/statistics/totals`, plus notes on how per-tag usage is attributed (untagged rooms under `common`, multi-tag rooms counted in full for each tag, so tag sums can exceed `GET /api/v1/statistics`)

### Changed

- `GET /api/v1/statistics/team/current` and `GET /api/v1/rooms/{room}/statistics/current` no longer take `date_start` / `date_end` (added in 1.2.4) — they always report the current billing period and ignore any dates sent. `GET /api/v1/statistics/current` documented the same way
- `captions_enabled` notes that it has no effect unless `transcription_enabled` is also true; `captions_language` notes that it is also the transcription language
- Recording bookmark `POST`: `participant` must be an existing participant once the session has finished, and `time` must not exceed the recording length

## [1.2.5] - 2026-09-14

### Added

- `POST /api/v1/recordings/{recording}/bookmarks` — marks a moment of a recording, either live or after the fact; takes a `participant` (either `{ name, external_id }` or `{ id }`), `bookmark` text (max 255 characters) and a `time` offset in seconds. Bookmarks added this way come back from the existing bookmarks endpoint alongside the ones added from the room
- `POST /api/v1/libraries/{library}/files/{libraryFile}/move` — moves a file to another folder in the same library; `folder_id` is required and accepts `null` for the library root
- `POST /api/v1/libraries/{library}/folders/{libraryFolder}/move` — moves a folder under another parent in the same library; `parent_id` is required and accepts `null` for the library root. The target cannot be the folder itself or one of its subfolders

### Changed

- `POST /api/v1/rooms/{room}/chat` is back in the API and documented again, with a different request body than the version withdrawn in August 2026: it now takes a `participant` object (either `{ name, external_id }` or `{ id }`) alongside `message`, plus an optional `breakout_id`. The Chat section's note saying the endpoints were read/export/delete only has been removed

## [1.2.4] - 2026-09-01

### Added

- Shared Notes section in api-reference.md — `GET /api/v1/rooms/{room}/shared-notes/export` (`md`, `txt`, or `html`) and `DELETE /api/v1/rooms/{room}/shared-notes`, which starts a fresh document and returns `400` while a session is live
- `locale` / `lang` query parameters documented on every export endpoint (chat, Q&A, polls, quizzes, room transcripts, session transcripts) — they set the language of column headers and labels, and `lang` is an alias used when `locale` is absent
- `date_start` / `date_end` on `GET /api/v1/statistics/team/current` and `GET /api/v1/rooms/{room}/statistics/current`
- Note that `DELETE /api/v1/rooms/{room}/resources` and `DELETE /api/v1/sessions/{session}/resources` return `400` when the room or session is live (the API changed this from `422`)

### Changed

- Export endpoints now take `locale` / `lang` as query parameters instead of an optional request body — the transcript, polls, and quiz export docs were showing a request-body table that no longer applies

### Removed

- `POST /api/v1/rooms/{room}/chat` — the send-chat-message endpoint was withdrawn from the API with no replacement. The Chat section now notes that its endpoints are read/export/delete only

## [1.2.3] - 2026-08-21

### Added

- `global_lock_enabled` and `toolbar_lock_icon_enabled` room settings in api-reference.md, under Join, Lobby & Consent — global lock keeps everyone out once a moderator locks the room (except the first holder of `start_session` or `control_room_entry`, so the room can never lock everyone out), and the toolbar lock icon shows and toggles the current lock state

### Notes

- OpenAPI spec adds a `manage_present_content` role permission, bringing `GET /api/v1/permissions` to 58 keys — the count already documented in api-reference.md, so no change was needed there

## [1.2.2] - 2026-08-14

### Added

- `local_mute_enabled` room setting in api-reference.md — lets participants mute anyone just for themselves, or isolate a single speaker, without affecting what the rest of the room hears or anyone's actual microphone

## [1.2.1] - 2026-07-31

### Added

- Full authoritative webhook event list (39 events) in api-reference.md, sourced from `GET /api/v1/events`, organized by category (session/room, participants, phone participants, recordings, Q&A, content library) — replaces the previous two-event placeholder
- Webhook examples (Node and Python) gained handlers for `session_started`, `session_ended`, `recording_ready`, and `session_transcript_ready`

## [1.2.0] - 2026-07-30

Full audit of the skill against the OpenAPI spec and the published SDK package, with three independent verification passes (API reference vs spec, SDK reference vs @digitalsamba/embedded-sdk, cross-file consistency).

### Fixed

- **api-reference.md** — removed 8 documented endpoints that do not exist in the API (including the entire previous Statistics section and both Live Status count endpoints) and replaced them with the real endpoints; poll options now use `text` (previously documented as `label`, which the API rejects); removed the webhook `secret` field and HMAC/`X-Signature` signing mechanism (the real mechanism is the `authorization_header` bearer token); webhook event names corrected to snake_case (`participant_joined`, `participant_left`), with `GET /api/v1/events` documented as the authoritative list; fixed invalid permission names in the roles example (`chat` → `general_chat`, `emoji_reactions` → `room_reactions`); fixed room settings field names that don't exist in the API (`default_language` → `language`, `logo_url` → `custom_logo`, `toolbar` object → `toolbar_enabled`/`toolbar_position`/`toolbar_color`); `watermark_text` max length corrected from 50 to 150 chars
- **sdk-reference.md** — corrected most event payload shapes (`userJoined` is `{ user, type }` and fires for remote users too, `userLeft` is `{ user }`, `usersUpdated` is `{ users }`, `permissionsChanged` data is the permission map itself, `roleChanged` uses `to`, `mediaDeviceChanged` identifies devices by `label`/`kind`, and 8 more); rewrote the virtual background API to the real option shape (`{ blur | image | imageUrl | video | videoUrl, enforce }` — the previously documented `{ type, value }` form does nothing); fixed inverted `endSession()` semantics (confirmation dialog is the default; pass `false` to skip); permission strings documented as snake_case with a working `PermissionTypes` import path; fixed the TypeScript import example (previous form didn't compile); `hasPermissions([...])` documented as OR, not AND
- **SKILL.md / patterns.md / examples** — replaced the non-existent `connectionFailure` event (used in the quick start, six patterns, and the React hook) with the real error events `appError`, `mediaConnectionFailed`, `mediaPermissionsFailed`; removed invented error codes; replaced non-existent `destroy()` with `leaveSession()` + iframe removal; fixed `frame:`/`root:` misuse in two patterns; `lobby_enabled` → `lobby_message`; fixed an undefined variable and relative API URLs; webhook examples rewritten for snake_case events and `Authorization`-header verification (including a crash fix when comparing signatures of different lengths); Python token example no longer emits `"ud": null`

### Added

- **api-reference.md** — 49 previously undocumented endpoints, reaching full coverage of all 142 API operations: recording and transcription start/stop, archived recordings and unarchive, recording bookmarks, per-poll CRUD/results/export, phone participant lifecycle and hand controls, room participants and sessions, room resource deletion, library CRUD/folders/hierarchy/file links/webapps, `GET /api/v1/permissions`, `GET /api/v1/events`; all 127 room settings now documented in grouped tables (previously 44), plus team-only settings `domain` and `favicon`
- **sdk-reference.md** — `connected` and `roomJoined` events, `startMobileScreenshare`/`stopMobileScreenshare`, `InitOptions.cname` and `templateParams`, the `InstanceProperties` second constructor argument (including `reportErrors`), optional arguments on toggle/open/close methods, and a corrected "wait before calling methods" section explaining that messages before `connected` are silently dropped
- **examples/** now included in the release zip and manual install instructions

### Changed

- SDK reference version updated to 0.0.57 (verified metadata-only: the entire code delta from 0.0.56 is the `PACKAGE_VERSION` string)
- Python examples README now recommends local JWT signing for production, consistent with jwt-tokens.md

## [1.1.14] - 2026-07-30

### Added

- Documented the transcription/captions room settings group, previously missing from the room settings table: `transcription_enabled`, `transcription_auto_start_enabled`, `captions_enabled`, `captions_language`, `captions_in_recordings_enabled`
- `captions_language` documented with the expanded 14-language list from the latest OpenAPI spec (`bg`, `ca`, `da`, `fi`, `sv`, `tr` added to the previous 8)

## [1.1.13] - 2026-07-30

### Added

- New room settings (fixes #22):
  - `video_tile_layout_mode` — choose where the participant name and status icons appear on each video tile (`top` or `bottom`)
  - `transcription_store_enabled` — store transcripts & summaries (also available as a team default setting)
- New endpoint `POST /libraries/{library}/whiteboards` — create a whiteboard file, with optional `folder_id` and new `private` flag
- SDK waiting room events `waitingUsersJoined` and `waitingUsersLeft`, with a note that internal `userLeftBatch` messages are expanded into individual `userLeft` events (fixes #23)

### Changed

- SDK version updated to 0.0.56
- `POST /rooms/{room}/token` documented to accept the room UUID or room friendly URL as the path parameter

## [1.1.12] - 2026-07-01

### Added

- New room setting `video_fit_mode_enabled` (fixes #21): when enabled, participant video streams display in full without cropping, with a per-participant, per-session override available from the in-room settings menu

## [1.1.11] - 2026-06-08

### Added

- 2 new poll CSV bulk-import endpoints (fixes #20):
  - `GET /rooms/{room}/polls/template` — download a CSV template for poll import
  - `POST /rooms/{room}/polls/import` — bulk import polls from a CSV file (`multipart/form-data`)

## [1.1.10] - 2026-06-03

### Changed

- Quiz `title` and question `text` max length increased from 255 to 512 characters, matching the updated OpenAPI spec (fixes #19)

## [1.1.9] - 2026-05-21

### Added

- 12 new Q&A endpoints for fine-grained question and answer management (fixes #17):
  - `PATCH /rooms/{room}/questions/{question}` — update question text
  - `DELETE /rooms/{room}/questions/{question}` — delete a single question
  - `POST /rooms/{room}/questions/{question}/dismiss` — dismiss a question
  - `POST /rooms/{room}/questions/{question}/reopen` — reopen a dismissed question
  - `POST` / `DELETE /rooms/{room}/questions/{question}/vote` — add/remove a participant's upvote
  - `POST /rooms/{room}/questions/{question}/answers` — post an answer (with optional `private` flag)
  - `PATCH` / `DELETE /rooms/{room}/questions/{question}/answers/{answer}` — update/delete an answer
  - `POST /rooms/{room}/questions/{question}/live-answers/{start,stop,cancel}` — manage live in-session answers
- `connection_quality_indicator_enabled` room setting — show participants their local connection quality indicator
- `pin_panels_enabled` room setting — allow roles with permission to force-pin tiles for everyone
- `mediaConnectionFailed` SDK event — fired when media connection to the SFU fails (fixes #18)
- `joinScreenEnabled` roomSettings option — show/hide the pre-join name/device screen
- SDK reference version bumped to 0.0.55

## [1.1.8] - 2026-03-21

### Added

- `GET /sessions/{session}/summary` endpoint — retrieve AI-generated session summary (async, poll until READY) (fixes #16)
- `POST /sessions/{session}/end` endpoint — end a live session
- `GET /sessions/{session}/transcripts/export` endpoint — export session transcripts with locale support
- `DELETE /sessions/{session}/chat` endpoint — delete session chat messages
- `DELETE /sessions/{session}/questions` endpoint — delete session Q&A
- `DELETE /sessions/{session}/summaries` endpoint — delete session summaries
- `DELETE /sessions/{session}/transcripts` endpoint — delete session transcripts
- `DELETE /sessions/{session}/polls` endpoint — delete session polls
- `DELETE /sessions/{session}/recordings` endpoint — delete session recordings
- `DELETE /sessions/{session}/resources` endpoint — delete all session resources with optional PII anonymisation
- `DELETE /rooms/tags` endpoint — bulk delete rooms by tag
- `POST /rooms/{room}/phone-participants/{callId}/mute` endpoint — mute phone participant
- `POST /rooms/{room}/phone-participants/{callId}/unmute` endpoint — unmute phone participant
- `chat_reactions_extended_enabled` room setting — expanded emoji set for chat reactions
- `virtual_backgrounds_v2_enabled` room setting — new virtual background engine
- `locale`/`lang` parameters on transcript export endpoints — export in en, it, de, es

## [1.1.7] - 2026-03-07

### Added

- `POST /rooms/{room}/chat` endpoint — send chat messages to active sessions (fixes #13)
- `POST /rooms/{room}/questions` endpoint — create Q&A questions via API
- `POST /rooms/{room}/quizzes/import` endpoint — import quizzes from CSV
- `GET /rooms/{room}/quizzes/template` endpoint — download quiz CSV template
- `chat_reactions_enabled` room setting — emoji reactions on chat messages
- `chat_persistence_enabled` room setting — retain chat across sessions
- `watermark_enabled` and `watermark_text` room settings — screen watermark to discourage unauthorized recording
- `default_language` room setting with 2 new languages: `ca-ES` (Catalan), `nb-NO` (Norwegian Bokmål)
- `timing_mode` and `time_limit_seconds` quiz fields — per-question or whole-quiz timing

## [1.1.6] - 2026-03-07

### Added

- **Method Quick Reference** table in sdk-reference.md — flat, scannable index of all 60+ SDK methods with exact names and descriptions
  - Fixes issue where AI agents could find background context but not specific method names, causing incorrect method calls

## [1.1.5] - 2026-02-25

### Fixed

- `createWhiteboard` signature — correct parameters are `{ personal, folderId }` not `{ name }` (fixes #12)
- `TileActionScope` — replaced non-existent `'custom'` with correct `'all'` value
- Removed `connectionFailure` event (not present in SDK source)

### Added

- 4 missing events: `localTileMaximized`, `localTileMinimized`, `userMaximized`, `mediaPermissionsFailed`
- 4 missing permission types: `inviteParticipant`, `seeParticipantsPanel`, `controlRoomEntry`, `editWhiteboard`
- 4 missing feature flags: `qa`, `contentLibrary`, `whiteboard`, `captions`
- 15 `roomSettings` options documenting full `InitialRoomSettings` interface

## [1.1.4] - 2026-02-18

### Added

- `invite_participants_advanced_enabled` room setting — controls advanced invite UI with copyable links (fixes #9)
- `applySpokenLanguageToAll` option for `configureCaptions()` — moderators can apply spoken language to all participants
- `publicRoomUrl` room setting in SDK InitOptions — override public room URL for invitation links
- `roomSettings` table in SDK InitOptions documentation
- `audioOnly` and `showTopbar` fields to `RoomState` interface (backfill from SDK 0.0.50/0.0.52)

### Changed

- SDK version updated to 0.0.54 (fixes #10)

## [1.1.3] - 2026-02-10

### Added

- `auto_pip_enabled` room setting — automatic Picture-in-Picture when participants switch tabs/apps (fixes #8)
- `room_reactions_enabled` room setting — emoji reactions in rooms
- `emoji_reactions` role permission

## [1.1.2] - 2026-01-26

### Added

- **Quizzes API** (8 endpoints): Full CRUD for in-meeting quizzes with questions, choices, results, and export (fixes #6)
- **Restreamers API** (2 endpoints): Start/stop RTMP streaming to YouTube, Vimeo, Cloudflare, or custom servers (fixes #6)
- `DELETE /sessions/{session}/quizzes` endpoint in Sessions section
- `startRestreaming()` and `stopRestreaming()` SDK methods (fixes #7)

### Changed

- SDK version updated to 0.0.53

## [1.1.1] - 2026-01-05

### Added

- Phone Bridge (SIP) endpoints in api-reference.md: `POST /rooms/{room}/phone/connect` and `POST /rooms/{room}/phone/disconnect` (fixes #5)

### Changed

- GET polls endpoint now returns paginated response with `total_count` and `data` array

### Removed

- `GET /rooms/{room}/quizzes/export` endpoint (removed from API)

## [1.1.0] - 2025-12-18

### Changed

- **BREAKING**: Moved skill files to repo root for proper submodule support
  - Submodule install now preferred: `git submodule add <url> .claude/skills/digital-samba`
  - Manual copy path changed (see README)
- Updated README with new installation instructions
- Updated release workflow for new structure

### Added

- Version check instructions in SKILL.md - ask your AI agent "Is my Digital Samba skill up to date?"

## [1.0.8] - 2025-12-17

### Added

- `default_role` constraint documentation - must be included in `roles` array (fixes #3)

## [1.0.7] - 2025-12-17

### Added

- `recording_bookmarks_enabled` room setting in api-reference.md
- `friendly_url` 32-character limit constraint documentation (fixes #1)
- Poll `type` field with `single`, `multiple`, `free` options in api-reference.md
- Poll option `id` field in api-reference.md

### Changed

- Poll `multiple` boolean field marked as deprecated (use `type: "multiple"` instead)

## [1.0.6] - 2025-12-09

### Changed

- Updated SDK reference with official documentation for: Custom Tiles, Tile Actions, UI Callbacks, Frame Event Listeners, Runtime Branding, Whiteboard Image Injection

## [1.0.5] - 2025-12-08

### Added

- `start_session` role permission documentation in jwt-tokens.md

## [1.0.4] - 2025-12-08

### Added

- Playwright E2E testing pattern in patterns.md

## [1.0.3] - 2025-12-07

### Added

- Production bundling recommendation for SDK in sdk-reference.md and patterns.md

## [1.0.2] - 2025-12-07

### Added

- VERSION file to skill

## [1.0.1] - 2025-12-07

### Added

- Iframe sizing guidance in patterns.md - documents that the SDK iframe does not auto-size and provides CSS/Tailwind solutions for common layout issues

## [1.0.0] - 2025-12-06

### Added

- Initial release of Digital Samba AI coding agent skill
- SKILL.md with quick start guide and overview
- api-reference.md with complete REST API documentation (97 endpoints)
- sdk-reference.md with SDK methods, events, and properties
- patterns.md with 6 integration patterns
- jwt-tokens.md with token authentication guide
- Standalone code examples for Node.js, React, and Python
- GitHub Action for automated release zip generation
