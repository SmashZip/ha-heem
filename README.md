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

*Earlier Hybrid home screen in a browser preview with simulated devices and sample camera images. The interface is in German.*

## Noncommercial use only

You may use, modify and share HEEM for free for noncommercial purposes. Keep the full [HEEM Noncommercial License](LICENSE), credit the original project, identify changes and share them under the same terms. Personal modifications can stay private.

No sales, paid installations, commercial hosting, business use, ad-supported versions or other direct or indirect monetization. This applies to forks and earlier v1.0.0 code too.

HEEM is source-available. Install it through a HACS **custom repository**. The noncommercial terms exclude it from the default HACS catalog.

## What you can do

- Open a room from the sidebar or the phone dock. HEEM builds rooms from your Home Assistant areas and respects manual overrides.
- Drag to sort your devices in **⋯ → Einstellungen**.
- Swipe a lit dimmable tile to adjust brightness, tap to switch it or hold to open its native controls. Tap other devices for details. Door contacts display status only.
- Check temperatures, open contacts and warnings from the top row. A missing contact is flagged as unknown.
- Pin camera previews, then expand a feed to request live video. Streaming requires a compatible camera and Home Assistant setup.
- Choose **Classic**, **Hybrid** or **Liquid Glass** in **⋯ → Darstellung**. Each browser remembers the theme for the current Home Assistant user. Select **Abend** for the sunset look above.

## Install with HACS

1. Select **Add to Home Assistant** above, confirm your instance and open HEEM in HACS or Marketplace. If the link is unavailable, open **HACS → ⋮ → Custom repositories**. Add `https://github.com/SmashZip/ha-heem` as **Dashboard**.
2. Search for **HEEM Dashboard Strategy** and download the latest release.
3. Check **Settings → Dashboards → ⋮ → Resources**. If the HEEM module is missing, add `/hacsfiles/ha-heem/ha-heem.js` as a JavaScript module. Keep an existing HACS version parameter. Use only one copy of the resource.
4. Reload the frontend. If you already have a HEEM dashboard, open it and go to **⋯ → Einstellungen** as an administrator. Keep the existing dashboard.
5. For a new installation, open **Settings → Dashboards → Add dashboard** and choose **HEEM** under community dashboards when available. Create the dashboard, open it, then use **⋯ → Einstellungen**.

**Manual install** · Download [ha-heem.js](https://github.com/SmashZip/ha-heem/releases/latest/download/ha-heem.js), place it in `/config/www/ha-heem.js`, register `/local/ha-heem.js?v=1.2.0` as a JavaScript module and continue from step 4. Restart Home Assistant if you just created the www directory.

## Rooms and collection dates in v1.2

On phones the dock shows **HEEM**, **Räume**, **Kalender** and **Mehr**. Find cameras, technical information and all calendar events in **Mehr**. Tablets also have a sidebar.

### Room cards

1. Open **⋯ → Einstellungen → Räume**, then select a room. HEEM reads the floor from Home Assistant if available. Enter an **Etage** to override it. Clear the field to restore automatic assignment.
2. Add any missing devices to the room. Open **Schnellzugriffe bearbeiten** and choose up to four of those devices. Drag the handles to change the order. Each shortcut can have its own MDI icon. **Automatisch auswählen** restores suggestions.
3. Choose direct switching or details for lights, fans and switches. Other devices open their Home Assistant controls. Door contacts show status. Removing a shortcut leaves the device in the room.
4. Save, then open **Räume**. Tap the room name for all devices. Swipe horizontally from a dimmable light shortcut to adjust brightness. Tap to toggle or hold for details.

### Waste collection

1. Select one or more existing Home Assistant calendar entities in **⋯ → Einstellungen → Abfallkalender**. Existing calendar selections carry over automatically. HEEM reads those calendars and never writes to them.
2. Open **Abfallarten** to edit the name, MDI icon, color, visibility, default pin and comma-separated search terms for each collection type. Start with Glas, Papier, Valorlux, Bioabfall, Sperrmüll and Restmüll, or add your own. For a dedicated collection calendar, select the source and clear the search terms to use every event. For a shared calendar, use terms that match the event titles.
3. Select **Kalender** in the dock. Tap the month name to switch between week and month, use the arrows to browse and tap any date to see its pickups. Multiple dots mean multiple types. **Mehr → Alle Termine** keeps unrelated events available.
4. Tap a pin to show or hide that type on your home and room screens. Personal pins are saved per user and browser and override shared defaults. The default preview is 48 hours. Change it in **Abfallarten** or turn it off. An optional evening reminder appears on the open dashboard. It does not send push notifications.

The calendar uses the time zone configured in Home Assistant. The initial agenda looks ahead about two months. You can browse six months in either direction. A failed calendar request shows a warning and falls back to the next event reported by the entity when possible.


## Configure your home

Open **⋯ → Einstellungen** in HEEM. Choose **Speichern** to save changes to the current Home Assistant dashboard for everyone who uses it. **Abbrechen** discards your draft. The same form is available from the native strategy editor on supported Home Assistant versions. Use Home Assistant’s save button there.

| In HEEM | What you can change |
| --- | --- |
| Allgemein | Set the title, default design, background, weather entity, automatic area discovery and local preference key. Personal appearance choices in **⋯** still take priority. |
| Startseite | Drag sections into position or hide them. The overview with warnings stays available. |
| Favoriten | Select **Entität hinzufügen**, search by name or entity ID and choose a result. Edit the display name directly. Clear the list to hide it or restore automatic suggestions. |
| Räume | Add a room or tap a room name to edit its icon, aliases and devices. Dragging devices enables your custom order across device types. Turn it off to group by type again. |
| Kameras, Personen, Abfallkalender, Technik | Pick entities, edit names and arrange them. The first two cameras appear on the home screen. Set camera preview mode and choose a sensor for the 24-hour history here. |
| Türen & Fenster, Warnmelder | Review detected sensors or choose them individually. Removing a sensor makes that list manual. |
| Ausgeblendet | Hide an entity across the entire dashboard. Remove it from this list to show it again. Hiding an entity does not change permissions. |

Move rows by their grip, with the on-screen arrows or with ↑ and ↓ when the grip has focus. Changing a room’s device list pins the current entries. Discovery still adds new matching devices. Removing an entry from a room keeps it out of that room’s automatic suggestions.

**Lights** · Tap to toggle. Hold to open Home Assistant controls. When a dimmable light is on, swipe horizontally across its tile to preview the brightness, then release to apply 1–100%. Use ← or → on a focused tile for five-point steps. Scroll vertically as usual.

The settings page requires an administrator and a dashboard managed in the Home Assistant UI. HEEM checks for intervening edits before saving. If you see a conflict, reopen settings and review the current configuration. File-managed YAML dashboards remain read-only in HEEM.

<details>
<summary>Optional YAML example and fallback for older Home Assistant versions</summary>

If your frontend does not show community dashboards, use a current Home Assistant version or create a separate empty dashboard and set its strategy once in the raw configuration editor. Only the first two lines below are required. Replace fictional IDs if using the full example. The in-dashboard settings page handles later changes on UI-managed dashboards.


```yaml
strategy:
  type: custom:heem
  title: HEEM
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
| `default_theme` | `hybrid`, `classic` or `liquid`. A saved choice takes priority. |
| `appearance` | `auto`, `day`, `dusk` or `night`. Auto uses sun elevation, a clock fallback and a weather tint. |
| `discover` | Adds supported visible devices by area, using the entity assignment before the device assignment. Select false for manual rooms only. |
| `exclude` | List of entity IDs to omit, including explicit mappings. |
| `camera_view` | `auto` for lighter previews or `live` for live requests on the grid. |
| `storage_key` | Set a different value for each dashboard if you use multiple copies. |

</details>

## Upgrades and troubleshooting

Apply published updates through HACS and refresh all clients. If moving from a different strategy, back up your dashboard and try HEEM on a separate one first. Change the strategy type to `custom:heem`. Keep your personal configuration in Home Assistant.

- **Unknown strategy** — Check that the JavaScript module loads, refresh the browser and verify the spelling of `custom:heem`.
- **Missing room** — Check area assignments, hidden status and user permissions. Add a manual room for unsupported sensor classes.
- **Missing data** — Check **Technik**. History requires recorded data. Cameras, people, calendars and boiler sensors use explicit mappings.
- **Shared tablet** — Use an appropriately restricted Home Assistant user. Hiding a tile does not restrict access. Keep personal configuration and credentials outside public repositories and the www directory.

## Development

The standalone module in `dist/` contains its own styles and mountain wallpaper. No build step is required. Run `node --check dist/ha-heem.js` and `node tests/validate.cjs` with Node.js 20 or newer. Tests use synthetic Home Assistant state and verify that the standalone module includes the full license. The HACS job checks custom repository packaging and explicitly excludes the default catalog’s open-source license requirement. Validate real streams, history and permissions on your installation.

[Home Assistant dashboard strategies](https://contributors.home-assistant.io/frontend/custom-ui/strategy/) · [HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)
