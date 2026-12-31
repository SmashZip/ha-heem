# HEEM changelog

## v2.0.0-rc.2 · Room cards, mowers and calendar previews

- Keep the original room surfaces and add state colors for active devices, open blinds, moving covers and alerts. Blinds display their position when available.
- Enable Enhanced Glass under Design & language for additional highlights and shadows. It starts off.
- Add a mower to a room, check its activity and battery when reported, and open the controls supported by the integration.
- Add, preview and reorder native and installed custom cards within individual rooms.
- Hide empty calendar previews. Select pinned pickups or all events and set Days ahead from 0 to 365. The default includes today and the next two days. Existing preview settings carry over.
- Keep the full calendar available from navigation. Native calendar cards on Home and in rooms follow the selected date window.

## v2.0.0-rc.1 · Home controls and visual editing

This pre-release combines the planned v1.3 through v2.0 work into one upgrade from v1.2.0.

- English is the default. Choose German, French or Luxembourgish for a dashboard or a personal browser profile.
- Use guided setup, visual design controls, custom images, icon search, card previews, drag-and-drop layouts, backup and restore.
- Open new controls for lighting, climate, blinds, media players, garage covers, fans, air purifiers and mowers. Activate scenes and review configurable suggestions.
- Explore energy, security, weather and garage views using Home Assistant entities.
- Configure wall display behavior, screen saver, motion wake, local PIN and a personal start page.
- Existing strategy type, resource name, three themes, room shortcuts and waste calendar are retained.

Tested with simulated Home Assistant data. Verify hardware controls, native cards, real camera streams, history and kiosk support on a test installation. See the [setup guide](README.md#try-heem-20).

## v1.2.0 · Rooms and waste collection

- Group rooms by floor. Show temperature, humidity or garage status and up to four configurable shortcuts per room.
- Reorder shortcuts, select icons, toggle lights, fans and switches, and dim active lights by swiping. Other devices open the Home Assistant control dialog.
- Browse waste collection dates by week or month with colored markers, same-day pickups and a highlighted next collection.
- Customize waste types, source calendars, matching terms, pins and reminder times in the visual editor. The optional evening reminder appears in HEEM.
- Find cameras, technical information and the general calendar in **Mehr** on mobile. Existing dashboard settings and all three themes remain supported.
- Added regression coverage for floor mapping, shortcut actions, calendar failures, stale responses, daylight saving time and year boundaries.


## v1.1.0 · Visual setup, ordering and light dimming

- Added **⋯ → Einstellungen** for administrators and a native Home Assistant strategy editor. Existing configurations continue to work.
- Search for devices, edit names, manage rooms, select cameras and sensors, and control discovery. Drag entities, rooms and home sections into order or use the arrow buttons.
- Swipe across an active dimmable light tile to preview brightness and release to apply it. Tap and hold gestures remain available.
- Check for intervening dashboard changes before saving and preserve unrelated configuration fields. File-managed dashboards remain read-only.
- Added regression tests for ordering, brightness, storage guards and compatibility with existing configurations.


## v1.0.1 · Noncommercial terms

- Added the HEEM Noncommercial License for the original release and this update. Noncommercial use, changes and free redistribution are allowed under the license. Commercial use is prohibited.
- Included the full license in the standalone module so it travels with HACS and manual downloads.
- Added a test for the exact license in both the repository and the distributed module. Kept all HACS checks except the open-source license check for default catalog submissions.
- No dashboard configuration changes are required.

## v1.0.0 · Initial release

- Responsive Home Assistant dashboard strategy with area discovery and manual room mappings.
- Classic, Hybrid and Liquid Glass themes with per-browser preferences.
- Light controls, climate summaries and contact warnings, including unknown and unavailable states.
- Expandable cameras, people, collection calendars, battery status and optional water temperature history.
- German interface, local assets and installation through a HACS custom repository.

Use `custom:heem` in the dashboard configuration. The release includes the standalone `ha-heem.js` module. See the README for setup and examples.
