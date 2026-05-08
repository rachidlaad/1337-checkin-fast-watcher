# 1337 Check-in Fast Watcher Extension

This extension runs inside your real Chrome session on:

`https://admission.1337.ma/candidature/check-in`

It reloads randomly between 3 and 10 seconds while no slots are visible. When slots appear, it stops refreshing, plays a loud alert, and auto-picks the best visible option with this priority:

- `Benguerir` first
- `Jul.`, `July`, `Juillet`, `Aug.`, `August`, `Aout`, `Août` second
- otherwise any visible available check-in

The chooser also downranks text that looks full, unavailable, closed, disabled, or part of the footer/navigation.

## Load It

1. Open Chrome.
2. Go to `chrome://extensions`.
3. Enable `Developer mode`.
4. Click `Load unpacked`.
5. Choose this folder:

`C:\1337\1337-checkin-extension`

6. Open or reload:

`https://admission.1337.ma/candidature/check-in`

You should see a dark watcher panel in the top-right corner.

Click `Enable sound` once in the watcher panel. Chrome may block alert sounds until you interact with the page.

## Publishing

Chrome Web Store submission materials are included in:

- `store-assets/STORE_LISTING.md`
- `store-assets/PRIVACY.md`
- `store-assets/PUBLISH_CHECKLIST.md`

## Controls

- `Enable sound`: unlocks audio once for the current tab/session.
- `Stop`: cancels pending refreshes, disconnects the observer, and freezes the watcher cleanly.
- `Start`: resumes watching after a manual stop or after a slot was detected.

## Reset After A Found Slot

If you want to clear the extension state manually, open DevTools Console on the page and run:

```js
sessionStorage.removeItem("__1337_checkin_stopped__")
sessionStorage.removeItem("__1337_checkin_found__")
location.reload()
```
