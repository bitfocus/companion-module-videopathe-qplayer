# 1.1.0

- Recall full or partial output mapping memories by number or name. Companion
  offers buttons for memories saved on each Player and a global bypass per Player.
- Set slicing, warp, masks, blend and colour separately for Display, DeckLink,
  NDI, OMT and WebRTC. Monitor the editor lock, active memory and output stages.
- Send built-in and custom OSC commands to QPlayer over UDP and display the
  listener's status. QPlayer also publishes mapping memory feedback over OSC.
- Display LINK clock lock, the signed gap against the MASTER in milliseconds
  and frames, and the automatic BACKUP speed adjustment.

These features follow the QPlayer 2026.12 API. Older QPlayer releases still
support the controls they already exposed.

# 1.0.1

- Address the Bitfocus review of v1.0.0: template ESLint configuration, Husky
  postinstall and pre-commit hook, lint-staged dependencies/configuration.
  The checkout workflow already uses the required `actions/checkout@v4`.
- Read the API PIN from Companion's secrets store in both lifecycle callbacks,
  for HTTP and WebSocket authentication. It stays out of ordinary config exports.
- Stop idle readout updates, ignore duplicate idle socket ticks, send only
  changed variables and check only time-related feedbacks on readout ticks.
- Clear empty end-of-playlist targets explicitly. Preserve host-resolved option
  values without deprecated variable parsing. Use visibility expressions.
- Keep a reachable connection online when a command is rejected. Contain malformed
  status responses and repaint errors. Explain invalid host/port configuration.
- Make the monitor OPEN preset explicitly open the window.
- Add saved trigger/sequence execution and enable/disable actions, playlist start
  and end bindings with signed offsets, device health and execution feedbacks,
  trigger variables, and presets.
- Add desktop value Undo/Redo actions, availability feedbacks and presets.
- Add per-Player media comments and trigger binding variables. Prefer media aliases
  in displayed names and selection lists.

New trigger/history controls require QPlayer 2026.11.0 or later. Existing controls
remain usable with QPlayer versions that do not publish these capabilities.
