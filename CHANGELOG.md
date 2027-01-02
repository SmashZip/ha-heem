# HEEM changelog

## v2.0.0-rc.15 · Activity notifications and full-screen rooms

- Open **Alerts** in the default navigation, **⋯ → Alerts**, or **Settings → Notifications**. Custom docks keep their assigned buttons. If Alerts is absent, use the bell on Home.
- As a Home Assistant administrator, select the registered Companion App phone and tap **Use this phone**. This selects the destination for this browser, dashboard and user. HEEM cannot identify the physical phone automatically. Check the recipient before enabling a rule.
- Tap **Add** and search for a sensor, or open a room sensor and choose **Activity notifications**. Set From and To, a delay in seconds and optional quiet hours, then **Create and enable**. No YAML import is required.
- Each sensor and phone pair has an independent Home Assistant automation. Use the switch to pause or resume it, or tap its name to edit. Choosing a different phone leaves existing rules running.
- Room names now open a full dashboard page in every design. Use Back to return. Device controls, categorized groups, brightness gestures, shortcuts and custom cards remain available.

## v2.0.0-rc.14 · Graphite and Porcelain

- Choose HEEM Flow in the three-dot menu. Under Flow room cards, choose Graphite for a compact list or Porcelain for tiles. For the demo pairings, set Graphite to Dark and Porcelain to Light. Both support Light, Dark and Automatic. Existing Flow users start with tiles and retain their color mode.
- Layout and color mode are stored per user, dashboard and browser. Room shortcuts are shared dashboard settings. Other designs keep their existing layouts.
- In automatic mode, Flow shows up to three active device shortcuts per room, prioritizing alerts and a mix of device types. Each icon represents one entity. Tap the room name for all devices.
- In Settings → Rooms → select a room → Edit shortcuts, choose and reorder up to eight devices. Edit the MDI icon, active color, label, tap, double tap or hold action. Editing a shortcut saves the current selection as a manual list. Use automatic selection to resume dynamic selection.
- Manual shortcuts default to Always show, so an off light can be turned back on. Set Visibility in Flow to Only when active or Hide in Flow for individual shortcuts. A hidden shortcut is still available in the room unless separately excluded. An empty manual list intentionally shows no shortcuts.
- Lights, switches and fans toggle directly by default. Blinds, media, sensors and climate open controls or details. Drag supported lit lights to dim. Layout and color combinations can be changed without reconfiguring shortcuts.

## v2.0.0-rc.13 · Dark mode for HEEM Flow

- Select HEEM Flow in the three-dot menu. Under HEEM Flow · Color mode, choose Light (default), Dark or Automatic. The same setting is in This device.
- Automatic follows the existing day and night schedule. Use the device clock for custom start and end times. The default uses the sun elevation with a clock fallback.
- Flow remembers its palette separately for this user, dashboard and browser. Glass, Bubble and Classic retain their background preferences.

## v2.0.0-rc.12 · Flow, Glass and device designs

- Open **⋯ → This device → Design for this device** and choose Classic, HEEM Bubble, HEEM Flow or HEEM Glass. Save on each device. Administrators can also open **Settings → Design for this device**. The design buttons in the appearance menu apply immediately.
- Profiles are local to the browser or app, Home Assistant user and dashboard. Clearing local storage resets the selection. Choose Dashboard default to follow the administrator's default. Existing Hybrid and Liquid Glass selections continue to work.
- Day and night choices take precedence over the base design. Set both to Current for a fixed design. The quick picker updates the active scheduled design when one is set.
- Flow uses a light palette and illustrated weather. Glass uses an alpine background or your configured wallpaper, with adjustable glass opacity. Both reuse room categories, custom cards, status colors and full-card dimming. An active or paused media player can appear above the dock. Tap its title for device controls or disable Mini player in This device.
- Weather appears when a weather entity is available. If no home section order is configured, Flow and Glass prioritize the summary, suggestions, rooms and favorites.

## v2.0.0-rc.11 · Room categories and full-card dimming

- In HEEM Settings → Rooms → select a room → Room categories, use the handles or arrows to reorder sections, add a named category and choose a section for each entity. Press Save. Automatic grouping remains the default.
- Hide in room removes the entity from the Bubble popup and its expanded device list. Shortcuts stay unchanged. Empty categories disappear. Reset categories restores automatic grouping for that room.
- Slide across an active dimmable light card to preview 1–100% brightness. Release to apply. Tap to toggle. Hold still and release to open details. Vertical swipes scroll.

## v2.0.0-rc.10 · Mobile layout, rooms and cameras

- Keep dashboard scrolling vertical. In Bubble, extra room shortcuts and summary buttons wrap onto new rows. Dimmable lights retain horizontal brightness gestures.
- Open a Bubble room for Security, Heating, Lights and Media, followed by switches, mowers and remaining devices when available. Covers appear under Security. The expanded room keeps custom cards. Manual ordering applies within each category.
- Use supported cover, target temperature and media controls directly in the room. Opening or closing a cover still needs confirmation. Tap the device name for details.
- Home now displays all cameras selected in Settings → Cameras in their saved order. Camera previews stack on phones. Automatic preview mode reduces load compared with requesting live video for every feed. Review camera visibility before using a shared display.

## v2.0.0-rc.9 · HEEM Bubble

Choose **⋯ → Design → HEEM Bubble** for this browser, or set **Settings → Design & language → Default theme** and save. Choose **Classic** in the same list to return to full-page rooms. Hybrid and Liquid Glass remain available. Existing themes are preserved on installation. Device-specific day and night schedules take precedence. Set both to Current for manual switching.

- Open Rooms for a floor-by-floor view. Active lights use yellow, blinds blue, media purple and alerts coral. Custom shortcut colors take priority.
- Tap a summary to see matching devices. Choose the categories under Settings → Summaries. Counts with missing readings use an asterisk or dash.
- Tap the room name to open a live sheet. Close it with ×, Escape or a downward swipe on the handle. Expand it for the complete room including custom cards. Rooms with only custom cards open directly. Disable Bubble room pop-ups in Design & language if preferred.
- Under Settings → Rooms, choose a room and edit shortcuts. Drag to reorder, set tap, double-tap and hold actions, and choose icons, sizes or colors. Each page shares its width among one to four controls. Swipe for the next four.
- Set wallpaper, opacity and motion in Design & language. Enhanced Glass remains optional and off by default. Review calendar days, pinned waste types and suggestion rules to control when reminders appear.

## v2.0.0-rc.8

Garage shows fuel and charge gauges. Set service dates or mileage reminders with an odometer in the same units. In Settings → Energy, select grid, solar and household power sensors and check the grid sign convention. Climate offers temperature adjustments for active single-target thermostats within their supported limits and increments.

## v2.0.0-rc.7

Open This device to personalize dock slots, hide shortcuts or inherit shared settings. Schedule day and night themes with the device clock, adjust night dimming and choose the slideshow interval for room photos. These preferences stay with the user and browser.

## v2.0.0-rc.6

In the card editor, require all or any visibility rules. Compare states, active status or numeric thresholds. Minimum age measures time since the entity state changed. Unavailable entities do not match. Search across views and devices, check suggestions and switch supported lights, switches and fans directly in results.

## v2.0.0-rc.5

Edit layout supports drag-and-drop ordering, templates and resizing. Drag the width handle vertically for minimum height (80–1200 px) or use the up and down arrow keys. Tap the height value or press Home on the handle to reset. Cards grow to fit content. Width snaps to the grid on larger screens. Undo and redo are available before saving.

## v2.0.0-rc.4 · Studio

- Add five dock destinations, dashboard search, two shortcut pages and configurable gestures.
- Extend visual layouts to custom views and room cards with resize handles, undo, redo and per-screen personal layouts.
- Duplicate cards and views, save reusable templates and set card visibility.
- Add scrollable counts with group action review, additional suggestions, vehicle details, climate summaries and tablet display options.

## v2.0.0-rc.3 · Visual card picker, custom views and summaries

- Browse by card or entity, search registered custom cards, star favorites and use supported card previews and visual editors.
- Create, arrange and open custom views from More, the sidebar, the device start page and room shortcuts.
- Set a label and active color for each of the four room shortcuts. Keep the existing icon, order and tap options.
- Choose summary categories and placement. Tap active counts to inspect the matching devices.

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
