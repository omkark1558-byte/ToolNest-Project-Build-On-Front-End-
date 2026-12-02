# UtilityHub – code review and update notes

## Changes applied
- Replaced the previous dark-only hard-coded CSS variables with light/dark theme tokens.
- Rebuilt the theme toggle around one shared hook; the selected theme is applied to the document root and saved in localStorage.
- Removed the decorative animated background component from the application shell.
- Added a consistent, restrained professional design layer for the dashboard and tool pages.
- Added the missing `/unit-converter` route and rebuilt its conversion result, unit swapping, precision, copy and reset behavior. Temperature, length and weight conversions are supported.
- Added a catch-all 404 route.
- Fixed a case-sensitive stylesheet import (`Button.css` vs `button.css`) that can fail on Linux build systems.
- Fixed EMI calculation for zero-percent interest.
- Switched password generation from `Math.random()` to the browser cryptographic random source and added clipboard failure feedback.
- Parsed date-of-birth input as a local calendar date to avoid UTC date shifts.
- Clarified that the existing currency rates are indicative sample values, not live exchange rates.

## Verification
- Local import-path scan: one case mismatch was found and corrected; a second scan should be run after any future changes.
- A production build could not be completed in this environment because dependency installation did not finish before the execution timeout. Run `npm install` and `npm run build` on the Windows machine to verify.
- This is a source-level review and targeted repair, not a guarantee that every feature is bug-free. Each tool should be manually tested with valid, invalid, boundary and mobile viewport inputs.
