<p align="center">
  <img src="docs/heem.png" width="104" alt="HEEM logo">
</p>
<h1 align="center">HEEM</h1>
<p align="center">A Home Assistant dashboard for the phone in your pocket and the tablet on your wall.</p>

<p align="center">
  <a href="#install-with-hacs">Install with HACS</a> ·
  <a href="#configure-your-home">Configuration</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

<p align="center">
  <img src="docs/phone.jpg" width="22%" alt="HEEM on a phone">
  <img src="docs/tablet.jpg" width="64%" alt="HEEM on a tablet">
</p>

*Hybrid theme in a browser preview with simulated devices and sample camera images. The interface is in German.*

## Noncommercial use only

You may use, modify and share HEEM for free for noncommercial purposes. Keep the full [HEEM Noncommercial License](LICENSE), credit the original project, identify changes and share them under the same terms. Personal modifications can stay private.

No sales, paid installations, commercial hosting, business use, ad-supported versions or other direct or indirect monetization. This applies to forks and earlier v1.0.0 code too.

HEEM is source-available. Install it through a HACS **custom repository**. The noncommercial terms exclude it from the default HACS catalog.

## What you can do

- Open a room from the sidebar or the phone dock. HEEM builds rooms from your Home Assistant areas and respects manual overrides.
- Tap a light to switch it or hold to open its native controls. Tap other devices for details. Door contacts display status only.
- Check temperatures, open contacts and warnings from the top row. A missing contact is flagged as unknown.
- Pin camera previews, then expand a feed to request live video. Streaming requires a compatible camera and Home Assistant setup.
- Choose **Classic**, **Hybrid** or **Liquid Glass** in **⋯ → Darstellung**. Each browser remembers the theme for the current Home Assistant user. Select **Abend** for the sunset look above.

## Install with HACS

1. Open **HACS → ⋮ → Custom repositories**. Add `https://github.com/SmashZip/ha-heem` as **Dashboard**.
2. Search for **HEEM Dashboard Strategy** and download the latest release.
3. Check **Settings → Dashboards → ⋮ → Resources**. If the HEEM module is missing, add `/hacsfiles/ha-heem/ha-heem.js` as a JavaScript module. Keep an existing HACS version parameter. Use only one copy of the resource.
4. Reload the frontend. Create a new empty dashboard. Open **Edit dashboard → ⋮ → Raw configuration editor** and paste the block below as the entire configuration. Save and reload.

```yaml
strategy:
  type: custom:heem
  title: HEEM
  default_theme: hybrid
  appearance: auto
  discover: true
```

**Manual install** · Download [ha-heem.js](https://github.com/SmashZip/ha-heem/releases/latest/download/ha-heem.js), place it in `/config/www/ha-heem.js`, register `/local/ha-heem.js?v=1.0.1` as a JavaScript module and continue from step 4. Restart Home Assistant if you just created the www directory.

## Configure your home

Start with discovery, then add only the overrides you need under `strategy`. Replace the fictional IDs below with your own. The first two cameras appear on the home screen. The **Kameras** page shows every configured feed.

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

## Upgrades and troubleshooting

Apply published updates through HACS and refresh all clients. If moving from a different strategy, back up your dashboard and try HEEM on a separate one first. Change the strategy type to `custom:heem`. Keep your personal configuration in Home Assistant.

- **Unknown strategy** — Check that the JavaScript module loads, refresh the browser and verify the spelling of `custom:heem`.
- **Missing room** — Check area assignments, hidden status and user permissions. Add a manual room for unsupported sensor classes.
- **Missing data** — Check **Technik**. History requires recorded data. Cameras, people, calendars and boiler sensors use explicit mappings.
- **Shared tablet** — Use an appropriately restricted Home Assistant user. Hiding a tile does not restrict access. Keep personal configuration and credentials outside public repositories and the www directory.

## Development

The standalone module in `dist/` contains its own styles and mountain wallpaper. No build step is required. Run `node --check dist/ha-heem.js` and `node tests/validate.cjs` with Node.js 20 or newer. Tests use synthetic Home Assistant state and verify that the standalone module includes the full license. The HACS job checks custom repository packaging and explicitly excludes the default catalog’s open-source license requirement. Validate real streams, history and permissions on your installation.

[Home Assistant dashboard strategies](https://contributors.home-assistant.io/frontend/custom-ui/strategy/) · [HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/)
