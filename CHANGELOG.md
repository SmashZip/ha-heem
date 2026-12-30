# HEEM changelog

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
