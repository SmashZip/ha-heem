<p align="center">
  <img src="docs/heem.png" width="104" alt="HEEM logo">
</p>
<h1 align="center">HEEM</h1>
<p align="center">A Home Assistant dashboard for the phone in your pocket and the tablet on your wall.</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=SmashZip&amp;repository=ha-heem&amp;category=plugin"><img src="docs/add-to-home-assistant.svg" width="270" height="48" alt="Add to Home Assistant"></a>
</p>

<p align="center">
  <a href="#install-with-hacs">Install with HACS</a> ·
  <a href="#configure-your-home">Configuration</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img src="docs/phone.jpg" width="22%" alt="HEEM on a phone">
  <img src="docs/tablet.jpg" width="64%" alt="HEEM on a tablet">
</p>

*Earlier German Hybrid home screen in a browser preview with simulated devices and sample camera images.*

## Noncommercial use only

You may use, modify and share HEEM for free for noncommercial purposes. Keep the full [HEEM Noncommercial License](LICENSE), credit the original project, identify changes and share them under the same terms. Personal modifications can stay private.

No sales, paid installations, commercial hosting, business use, ad-supported versions or other direct or indirect monetization. This applies to forks and earlier v1.0.0 code too.

HEEM is source-available. Install it through a HACS **custom repository**. The noncommercial terms exclude it from the default HACS catalog.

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
- Hide in room removes the entity from the room page. Shortcuts stay unchanged. Empty categories disappear. Reset categories restores automatic grouping for that room.
- Slide across an active dimmable light card to preview 1–100% brightness. Release to apply. Tap to toggle. Hold still and release to open details. Vertical swipes scroll.

## v2.0.0-rc.10 · Mobile layout, rooms and cameras

- Keep dashboard scrolling vertical. In Bubble, extra room shortcuts and summary buttons wrap onto new rows. Dimmable lights retain horizontal brightness gestures.
- Open a Bubble room for Security, Heating, Lights and Media, followed by switches, mowers and remaining devices when available. Covers appear under Security. The expanded room keeps custom cards. Manual ordering applies within each category.
- Use supported cover, target temperature and media controls directly in the room. Opening or closing a cover still needs confirmation. Tap the device name for details.
- Home now displays all cameras selected in Settings → Cameras in their saved order. Camera previews stack on phones. Automatic preview mode reduces load compared with requesting live video for every feed. Review camera visibility before using a shared display.

## v2.0.0-rc.9 · HEEM Bubble

Choose **⋯ → Design → HEEM Bubble** for this browser, or set **Settings → Design & language → Default theme** and save. All designs use full-page rooms from RC15 onward. Hybrid and Liquid Glass remain available. Existing themes are preserved on installation. Device-specific day and night schedules take precedence. Set both to Current for manual switching.

- Open Rooms for a floor-by-floor view. Active lights use yellow, blinds blue, media purple and alerts coral. Custom shortcut colors take priority.
- Tap a summary to see matching devices. Choose the categories under Settings → Summaries. Counts with missing readings use an asterisk or dash.
- Tap a room name to open its full page, including custom cards.
- Under Settings → Rooms, choose a room and edit shortcuts. Drag to reorder, set tap, double-tap and hold actions, and choose icons, sizes or colors. Bubble shows up to four controls per row, with more controls below.
- Set wallpaper, opacity and motion in Design & language. Enhanced Glass remains optional and off by default. Review calendar days, pinned waste types and suggestion rules to control when reminders appear.

## Try HEEM 2.0

[v2.0.0-rc.15](https://github.com/SmashZip/ha-heem/releases/tag/v2.0.0-rc.15) is a cumulative pre-release. Back up your dashboard before updating. The resource is shared by all HEEM dashboards on this instance.

## v2.0.0-rc.8

Garage shows fuel and charge gauges. Set service dates or mileage reminders with an odometer in the same units. In Settings → Energy, select grid, solar and household power sensors and check the grid sign convention. Climate offers temperature adjustments for active single-target thermostats within their supported limits and increments.

## v2.0.0-rc.7

Open This device to personalize dock slots, hide shortcuts or inherit shared settings. Schedule day and night themes with the device clock, adjust night dimming and choose the slideshow interval for room photos. These preferences stay with the user and browser.

## v2.0.0-rc.6

In the card editor, require all or any visibility rules. Compare states, active status or numeric thresholds. Minimum age measures time since the entity state changed. Unavailable entities do not match. Search across views and devices, check suggestions and switch supported lights, switches and fans directly in results.

## v2.0.0-rc.5

Edit layout supports drag-and-drop ordering, templates and resizing. Drag the width handle vertically for minimum height (80–1200 px) or use the up and down arrow keys. Tap the height value or press Home on the handle to reset. Cards grow to fit content. Width snaps to the grid on larger screens. Undo and redo are available before saving.

**English is the default** for new dashboards and upgrades without a language preference. Administrators can select English, Deutsch, Français or Lëtzebuergesch under **⋯ → Settings → Design & language → Language**. Use **⋯ → This device → Language** for a personal override, or choose **Default** to follow the dashboard. Personal preferences apply to the current Home Assistant user in this browser. Home Assistant cards, integration-provided text and entity names may follow their own language. Some secondary messages still use German, especially in French and Luxembourgish.

### First steps

1. Open **⋯ → Settings → Setup** as an administrator. Choose your theme, review automatic discovery and select any sensors you want to use. Finish with **Done → Save**. Existing dashboards can skip setup.
2. Open **⋯ → Edit layout** or hold an empty area of the home screen. Move sections with the handles or arrows. Drag the name buttons to sort favorites, scenes, people and cameras. Keyboard users can focus a handle and press an arrow key. Adjust section widths on larger screens, hide sections and save. **Default → Save** restores the shared layout.
3. Administrators can use **⋯ → Shared layout** to set the baseline for everyone. Personal changes take priority. Use **Settings → Cards** to insert a native or installed custom card, configure its entity and preview it. HEEM loads a card's visual editor when available. Advanced options on some third-party cards require the optional JSON field. Install those cards separately.
4. Under **Design & language**, adjust opacity, corner radius, spacing, size, accent or wallpaper. Add room photos and search for icons in **Rooms**. Small JPEG, PNG and WebP images work best. Uploaded photos are resized in the browser and saved with the shared dashboard.
5. Under **Backup**, export the shared configuration before making larger changes. Import a trusted HEEM backup or load the previous local snapshot, review it and save. A snapshot is attempted before an in-dashboard shared write. Browser storage limits apply. Exported JSON can include photos, entity names and card settings. Keep it private. Per-device preferences and PINs stay in this browser.

### Device controls and suggestions

Tap a device for controls or hold a light tile. Available features depend on the entity. Lights can show brightness presets, a color wheel and white temperature. Thermostats offer a dial and slider. Covers show position and movement. HEEM asks before moving a cover, starting a mower or activating a scene. Check scene actions before enabling them on a shared screen.

Players can show artwork, transport, volume and source controls. Directional keys require a remote on the same Home Assistant device that understands the displayed commands. Fans and purifiers can show speed, presets and linked filter or air quality sensors. Mowers can show battery sensors, start, pause and dock controls. Open **Home Assistant** in a control panel for native details, or disable **Device controls** in Design & language.

**Settings → Suggestions** controls seven on-screen reminders. These cover a garage left open, heating with a window open in the same room, tomorrow’s pinned collection, low batteries, lights left on when all selected people are away, rain during irrigation and vehicle service due within 14 days. The default garage delay is 30 minutes. Use the close button to dismiss a suggestion for an hour. HEEM runs these checks in the open dashboard. Suggestions do not send push notifications. Use Alerts for background notifications.

### Activity notifications

**Requirements.** HEEM uses the same administrator configuration API as the Home Assistant automation editor. Home Assistant must support UI-managed automations, the current plural triggers/conditions/actions syntax (2024.10 or later) and loading automations.yaml. Register the receiving phone with the Companion App, allow notifications and check that its notify.mobile_app_* action appears in Developer Tools → Actions. HEEM does not send an automatic test notification.

**Example.** To get an alert after a garage contact stays open for 30 minutes, select the contact in Alerts, choose Any → Open, enter 1800 seconds, and tap Create and enable. The sensor must change after the rule is enabled. For immediate activity in either direction use Any → Any and 0. For motion choose Detected. For other sensors use exact raw state strings from Developer Tools → States. Avoid unrestricted numeric sensors that update frequently.

**Delivery.** Unknown, unavailable, startup and attribute-only changes are ignored. A state change during the delay cancels that pending alert. A restart or automation reload clears pending delays. Quiet hours use the Home Assistant time zone at delivery, including overnight ranges. Suppressed events are not replayed. Each rule has one recipient and one combination of filters and delay. To notify a second phone, select it and create the corresponding rule.

**Management.** The Home Assistant server runs these automations even with the dashboard closed. A browser remembers its chosen recipient locally. Other administrators managing the same sensor and phone see the same rule. A dashboard backup does not include automations. Back up Home Assistant before changing rules. Disabling a rule keeps it for later. To remove it, delete the matching HEEM automation in Settings → Automations & scenes in Home Assistant. Uninstalling the dashboard does not delete automations. If you rename a sensor or replace a phone, review its old rules there. If a rule is edited outside HEEM, HEEM refuses to overwrite an unrecognized configuration. Inspect its trace in Home Assistant if delivery fails. A confirmed switch shows the automation state, not a delivery receipt.

### More views

| View | What it shows | What to set up |
| --- | --- | --- |
| Energy | Grid power, solar output, storage charge, consumption, cost, top power readings and 1, 7 or 30 days of charts | Check detected entities under Settings → Energy. Use a recorded energy meter with statistics, power sensors in W or kW and an existing cost sensor. Cost shows the sensor value. Review the ranking for overlapping meters. |
| Security | Cameras, garage doors, alarm panels, contacts and recent motion | Select cameras and contacts. Discovery adds available alarm and motion entities. A recorded history and appropriate access are needed for past motion. |
| Weather | Conditions, forecast, wind compass, rain, radar, warnings and indoor and outdoor history | Bind the weather entity and optional station sensors, including Davis sensors already exposed in Home Assistant. Radar uses an image or camera entity. Hourly forecasts depend on provider support. |
| Garage | Door controls, temperature, humidity, vehicle photos, status, charger and service dates | Add vehicles and map each entity in Settings → Garage. Enter a service description and due date for each vehicle. |

### Wall tablet

Open **⋯ → This device** to choose a start page, sidebar behavior, idle return, night dimming, screen saver, wake-on-motion sensor and screen wake lock. Full screen and wake lock depend on browser support. Motion dismisses HEEM’s clock while the page is running. It cannot wake a powered-off tablet. The optional local PIN requires Web Crypto in a secure context such as HTTPS. It discourages casual settings changes. It can be cleared with browser data and does not replace Home Assistant permissions. Use a dedicated, appropriately restricted tablet account.


## What you can do

- Open a room from the sidebar or the phone dock. HEEM builds rooms from your Home Assistant areas and respects manual overrides.
- Drag to sort your devices in **⋯ → Settings**.
- Swipe a lit dimmable tile to adjust brightness, tap to switch it or hold to open its controls. Tap other devices for details. Door contacts display status only.
- Check temperatures, open contacts and warnings from the top row. A missing contact is flagged as unknown.
- Pin camera previews, then expand a feed to request live video. Streaming requires a compatible camera and Home Assistant setup.
- Choose **Classic**, **HEEM Bubble**, **HEEM Flow** or **HEEM Glass** in **⋯ → Appearance**. Each browser remembers the theme for the current Home Assistant user. Select **Dusk** for the sunset look above.

## Install with HACS

1. Select **Add to Home Assistant** above, confirm your instance and open HEEM in HACS or Marketplace. If the link is unavailable, open **HACS → ⋮ → Custom repositories**. Add `https://github.com/SmashZip/ha-heem` as **Dashboard**.
2. Open **HEEM Dashboard Strategy**. Choose **Download** or **Redownload**, enable pre-releases if offered and select **v2.0.0-rc.15**.
3. Check **Settings → Dashboards → ⋮ → Resources**. If the HEEM module is missing, add `/hacsfiles/ha-heem/ha-heem.js` as a JavaScript module. Keep an existing HACS version parameter. Use only one copy of the resource.
4. Reload the frontend. If you already have a HEEM dashboard, open it and go to **⋯ → Settings** as an administrator. Keep the existing dashboard.
5. For a new installation, open **Settings → Dashboards → Add dashboard** and choose **HEEM** under community dashboards when available. Create the dashboard, open it, then use **⋯ → Settings**.

**Manual install** · Download [ha-heem.js](https://github.com/SmashZip/ha-heem/raw/v2.0.0-rc.15/dist/ha-heem.js) as /config/www/ha-heem-rc15.js and switch the existing module to /local/ha-heem-rc15.js?v=2.0.0-rc.15. Keep only one HEEM resource active.

## Rooms and collection dates

On phones the dock shows **HEEM**, **Rooms**, **Calendar** and **More**. Find cameras, technical information and all calendar events in **More**. Tablets also have a sidebar.

### HEEM Studio

Open ⋯ → Settings → Rooms, choose a room and set its accent, photo, button size and shape. Open Edit shortcuts to choose up to eight devices. Drag to reorder. Bubble shows four shortcuts per row. Swipe a dimmable light to adjust brightness. Other designs use a second page for extra shortcuts. When two pages are present in those designs, use the device controls to dim. Each shortcut can have an icon, label, active color and separate tap, double-tap and hold actions. Toggle is available on lights, fans and switches. Other devices open details or a page.

**Search and navigation**

Use the magnifying glass in the header or Ctrl/Cmd + K while focused in HEEM. Search by entity ID or name, including automations, or open a room, view or settings page. Device results open HEEM controls or Home Assistant details. Scene activation asks for confirmation. In Settings → Navigation choose up to five destinations, a dock style and optional auto-hide on scroll. If the tablet shows the sidebar, choose This device → Sidebar → Off to use the dock.

**Summaries and suggestions**

Choose categories and placement in Settings → Summaries. Swipe the counter row to see more. Tap a count to see devices. Hold a supported count to review a group action. Confirm only after checking the device list. Supported actions include turning off lights, switches or fans, pausing players and closing supported blinds, curtains, shades or shutters. Garage doors and locks are excluded. Battery alerts use the limit in Suggestions. A star next to a number means incomplete data.
Settings → Suggestions includes the garage delay, open windows during rain or heating, mower errors, battery warnings, laundry completion, high power, empty-house lights, waste collection and vehicle service. Choose the laundry entity and the exact finished state from Home Assistant. The power rule uses a W or kW sensor and a fixed threshold in watts. Weather forecasts depend on the integration. Suggestions appear on Home while the dashboard is open.

**Cards, templates and views**

Use Settings → Cards for Home or Add card inside a room or custom view. By entity suggests cards for a device. By card finds registered cards by name, type and description. Star frequently used cards. Previews and visual editors depend on each installed card. Enter type manually and JSON are optional fallbacks.
Open a card to duplicate it, save it as a template or add a Visibility condition based on an entity. Compare a raw state, choose Active or enter a numerical threshold. An unavailable condition entity hides the card. Find saved templates in Add card → Templates. Copies are independent. In Custom views, choose an icon, title, columns and summaries. Duplicate view copies the cards too.

**Visual layout**

Open ⋯ → Edit layout on Home, a room with cards or a custom view with cards. Drag handles or use arrows. Tap the width handle or drag it horizontally. Sections can be full or half width on larger screens. Custom views can use a full row or a column. The phone stacks cards to fit. Undo and redo apply to the current layout session. Save applies the personal layout to the current user, browser and width range. Widths below 700 px use the phone layout, 700–1199 px use tablet and 1200 px and up use desktop. Shared layout sets the common baseline. Default restores it for the current personal layout. Review custom placement after changing the card list or renaming a room.

**Garage, energy and climate**

Settings → Garage accepts vehicle photos, status, charge or fuel, range, windows, locks, odometer and service deadlines. Swipe between vehicles. To add BavarianData, install it separately, create a custom view with the BMW card, then choose that view under Garage → Show cards from. In Energy, bind your available sensors for power, solar, storage and consumption. Select day, week or month for graphs. Climate shows average temperature, heating and cooling activity and per-room controls.

**Tablet**

Open ⋯ → This device. Choose a start page, spacing, large controls, automatic return, night dimming, screen wake lock and screensaver. Fullscreen and keeping the display awake require browser support. A motion sensor can dismiss the HEEM screensaver while the browser is running. It cannot wake a powered-off tablet. Enable the optional slideshow to rotate room photos every minute. Upcoming events follow the calendar preview mode and days ahead. The local PIN guards HEEM settings on this browser. Home Assistant manages actual permissions.

### Room cards

1. Open **⋯ → Settings → Rooms**, then select a room. HEEM reads the floor from Home Assistant if available. Enter a **Floor** to override it. Clear the field to restore automatic assignment.
2. Add any missing devices to the room. Open **Edit shortcuts** and choose up to eight of those devices in two rows in Bubble or across two pages in other designs. Drag the handles to change the order. Give each shortcut its own MDI icon, short label and active color. **Default color** restores the automatic status color. **Select automatically** restores suggestions.
3. Choose direct switching or details for lights, fans and switches. You can also select a custom view as the tap action for any shortcut. Other devices default to their device controls. Door contacts show status. Removing a shortcut leaves the device in the room.
4. Save, then open **Rooms**. Tap the room name for all devices. Swipe horizontally from a dimmable light shortcut to adjust brightness. Tap to toggle or hold for details.

### Room appearance and cards

Status colors are always available. To add highlights and deeper shadows, enable **Settings → Design & language → Enhanced Glass**. This option starts off.

Open **Settings → Rooms**, select a room and choose **Add mower** for an available lawn mower. The mower tile shows its activity and battery when reported. Tap for supported controls or use **Edit shortcuts** to add it to the overview.

### Visual card picker

Select **Add card** in a room, a custom view or **Settings → Cards** for Home. Use **By entity** to start with an entity and prefill it where supported. **By card** searches the names, types and descriptions of built-in cards and registered custom cards. Tap the star to keep a card near the top in this browser.

For example, after installing and loading BavarianData, search for **BMW**, choose **BavarianData Card** and pick the vehicle in its editor. Available previews and editors depend on each card. HEEM reads `window.customCards`. For cards without registration use **Enter type manually**. Optional JSON remains available for advanced settings. Use the arrows in a room or view to change card order.

### Custom views

Open **Settings → Custom views → Add view**. Choose a title, an icon, automatic layout or one to three columns and whether to show home-wide summaries. Phones use a single column when space is limited. Add cards and save. Views appear in **More** and the sidebar. Set one as the starting page under **This device**, or open **Rooms → Garage → Edit shortcuts** and select it as a tap action. Removing a view removes its cards and resets linked room buttons to Details.

### Summaries

Open **Settings → Summaries** to choose lights, blinds, doors and windows, switches, media, fans, heating or lawn mowers. Enable summaries on Home, room cards and room detail pages independently. Zero counts are hidden by default. Tap an active count to inspect the devices. The existing Lights tile on Home still opens the full list.

Room counts use the entities in that room. Home counts combine dashboard entities by ID. A light group is skipped when all its members are represented. An asterisk means data is incomplete. Unknown devices do not count as active.

### Waste collection

1. Select one or more existing Home Assistant calendar entities in **⋯ → Settings → Waste calendar**. Existing calendar selections carry over automatically. HEEM reads those calendars and never writes to them.
2. Open **Waste types** to edit the name, MDI icon, color, visibility, default pin and comma-separated search terms for each collection type. Start with Glass, Paper, Valorlux, Organic waste, Bulky waste and Residual waste, or add your own. For a dedicated collection calendar, select the source and clear the search terms to use every event. For a shared calendar, use terms that match the event titles.
3. Select **Calendar** in the dock. Tap the month name to switch between week and month, use the arrows to browse and tap any date to see its pickups. Multiple dots mean multiple types. **More → All events** keeps unrelated events available.
4. Tap a pin to show or hide that type on your home and room screens. Personal pins are saved per user and browser and override shared defaults. Set **Days ahead** in **Waste calendar**. The default includes today and the next two days. Choose 0 for today only. Select **Pinned pickups**, **All events** or **Off**. The preview disappears when empty. Native calendar cards on Home and in rooms follow the same date window. An optional evening reminder appears on the open dashboard. It does not send push notifications.

The calendar uses the time zone configured in Home Assistant. The initial agenda looks ahead at least two months. Set **Days ahead** from 0 to 365. The dedicated calendar remains accessible even when the preview is hidden. You can browse six months in either direction. A failed calendar request shows a warning and falls back to the next event reported by the entity when possible.


## Configure your home

Open **⋯ → Settings** in HEEM. Choose **Save** to save changes to the current Home Assistant dashboard for everyone who uses it. **Cancel** discards your draft. The same form is available from the native strategy editor on supported Home Assistant versions. Use Home Assistant’s save button there.

| In HEEM | What you can change |
| --- | --- |
| General | Set the title, default design, background, weather entity, automatic area discovery and local preference key. Personal appearance choices in **⋯** still take priority. |
| Home | Drag sections into position or hide them. The overview with warnings stays available. |
| Favorites | Select **Add entity**, search by name or entity ID and choose a result. Edit the display name directly. Clear the list to hide it or restore automatic suggestions. |
| Rooms | Add a room or tap a room name to edit its icon, aliases and devices. Dragging devices enables your custom order across device types. Turn it off to group by type again. |
| Cameras, People, Waste calendar, System | Pick entities, edit names and arrange them. All selected cameras appear on the home screen. Set camera preview mode and choose a sensor for the 24-hour history here. |
| Doors & windows, Detectors | Review detected sensors or choose them individually. Removing a sensor makes that list manual. |
| Hidden | Hide an entity across the entire dashboard. Remove it from this list to show it again. Hiding an entity does not change permissions. |

Move rows by their grip, with the on-screen arrows or with ↑ and ↓ when the grip has focus. Changing a room’s device list pins the current entries. Discovery still adds new matching devices. Removing an entry from a room keeps it out of that room’s automatic suggestions.

**Lights** · Tap to toggle. Hold to open device controls. When a dimmable light is on, swipe horizontally across its tile to preview the brightness, then release to apply 1–100%. Use ← or → on a focused tile for five-point steps. Scroll vertically as usual.

The settings page requires an administrator and a dashboard managed in the Home Assistant UI. HEEM checks for intervening edits before saving. If you see a conflict, reopen settings and review the current configuration. File-managed YAML dashboards remain read-only in HEEM.

<details>
<summary>Optional YAML example and fallback for older Home Assistant versions</summary>

If your frontend does not show community dashboards, use a current Home Assistant version or create a separate empty dashboard and set its strategy once in the raw configuration editor. Only the first two lines below are required. Replace fictional IDs if using the full example. The in-dashboard settings page handles later changes on UI-managed dashboards.


```yaml
strategy:
  type: custom:heem
  title: HEEM
  language: en
  discover: true
  camera_view: auto
  weather: weather.example
  favorites:
    light.example: Wohnzimmer
    binary_sensor.example_entry: Haustür
  openings:
    - binary_sensor.example_entry
  alarms:
    - binary_sensor.example_smoke
  rooms:
    - name: Wohnzimmer
      floor: Erdgeschoss
      controls: [light.example, climate.example]
      aliases: [Living Room]
      icon: mdi:sofa-outline
      entities:
        light.example: Deckenlicht
        climate.example: Heizung
  cameras:
    camera.example: Eingang
  people:
    person.example: Alex
  calendars:
    calendar.example: Abholung
  technical:
    sensor.example_water: Warmwasser
  history: sensor.example_water
```

| Setting | Behavior |
| --- | --- |
| `default_theme` | `classic`, `bubble`, `flow` or `glass`. Legacy `hybrid` and `liquid` are recognized. A saved choice takes priority. |
| `appearance` | `auto`, `day`, `dusk` or `night`. Auto uses sun elevation, a clock fallback and a weather tint. |
| `discover` | Adds supported visible devices by area, using the entity assignment before the device assignment. Select false for manual rooms only. |
| `exclude` | List of entity IDs to omit, including explicit mappings. |
| `enhanced_glass` | Set to `true` for additional highlights and shadows. Defaults to `false`. |
| `calendar_days` | Whole number from 0 to 365. Includes today and this many additional local days. Defaults to 2 or uses your previous preview window. |
| `calendar_preview` | `pinned` for pinned pickups, `all` for all events on the selected calendars, or `off` to hide the built-in preview. |
| `rooms[].blocks` | Ordered list of room cards. Each entry takes an optional `title` and a Home Assistant card `config` object. |
| `camera_view` | `auto` for lighter previews or `live` for live requests on the grid. |
| `storage_key` | Set a different value for each dashboard if you use multiple copies. |

</details>

## Upgrades and troubleshooting

To revert, restore your saved dashboard configuration and load the previous stable module. Apply published updates through HACS and refresh all clients. If moving from a different strategy, back up your dashboard and try HEEM on a separate one first. Change the strategy type to `custom:heem`. Keep your personal configuration in Home Assistant.

- **Unknown strategy** — Check that the JavaScript module loads, refresh the browser and verify the spelling of `custom:heem`.
- **Missing room** — Check area assignments, hidden status and user permissions. Add a manual room for unsupported sensor classes.
- **Missing data** — Check **System**. History requires recorded data. Cameras, people, calendars and boiler sensors use explicit mappings.
- **Shared tablet** — Use an appropriately restricted Home Assistant user. Hiding a tile does not restrict access. Keep personal configuration and credentials outside public repositories and the www directory.

## Development

The standalone module in `dist/` contains its own styles and mountain wallpaper. No build step is required. Run `node --check dist/ha-heem.js` and `node tests/validate.cjs` with Node.js 20 or newer. Tests use synthetic Home Assistant state and verify that the standalone module includes the full license. The HACS job checks custom repository packaging and explicitly excludes the default catalog’s open-source license requirement. Validate real streams, history and permissions on your installation.

[Home Assistant dashboard strategies](https://contributors.home-assistant.io/frontend/custom-ui/strategy/) · [HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)
