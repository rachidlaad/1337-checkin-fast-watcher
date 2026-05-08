# Publish Checklist

## Before Upload

- Confirm the extension works from `chrome://extensions`
- Click `Enable sound` once and verify both sounds are distinct
- Verify `Stop` cancels refreshes cleanly
- Verify `Start` resumes watching cleanly
- Verify detection stops auto-refresh when a slot appears
- Confirm the package zip exists:
  - `C:\1337\1337-checkin-fast-watcher-v1.1.0.zip`

## Screenshots To Capture

Chrome Web Store usually expects screenshots that show the real product. Capture:

1. The check-in page with the watcher panel visible
2. The watcher panel after sound is enabled
3. The watcher panel in stopped state
4. The page when the placeholder section is visible

## Store Console Fields

- Name:
  - use text from `store-assets/STORE_LISTING.md`
- Summary:
  - use text from `store-assets/STORE_LISTING.md`
- Description:
  - use text from `store-assets/STORE_LISTING.md`
- Privacy:
  - use text from `store-assets/PRIVACY.md`

## Review Risks

- Do not mention bypassing limits or protections
- Describe it as a monitoring and alert helper for the 1337 check-in page
- Keep the single-purpose explanation consistent with the actual extension behavior
