# 1337 Check-in Fast Watcher

Chrome extension for watching the 1337 check-in page, auto-refreshing while no slots are visible, playing alerts, and auto-picking the best visible option.

## Direct Use

1. Download `1337-checkin-fast-watcher-v1.1.0.zip` from the repo or a GitHub release.
2. Extract the zip.
3. Open `chrome://extensions`.
4. Enable `Developer mode`.
5. Click `Load unpacked`.
6. Select the extracted `1337-checkin-extension` folder.
7. Open `https://admission.1337.ma/candidature/check-in`.
8. Click `Enable sound` once in the watcher panel.

## What It Does

- Reloads randomly between 3 and 10 seconds while no slots are visible
- Watches the exact check-in section for live changes
- Plays a small heartbeat sound before each auto-reload
- Plays a louder alert when a check-in appears
- Stops auto-refresh as soon as a check-in is detected
- Prefers `Benguerir`, then `Jul./Aug.`, then any other visible available option

## Included Files

- `1337-checkin-extension/`: unpacked Chrome extension
- `1337-checkin-fast-watcher-v1.1.0.zip`: packaged release zip
- `1337-checkin-extension/store-assets/`: store listing and publishing materials

## Notes

- This is a manual-install Chrome extension, not a Chrome Web Store install
- If Chrome stops audio after a long idle period, click `Enable sound` again
