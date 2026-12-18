# KEPVEIL · Chrome Web Store publication checklist

**Publisher:** Studio Keppi  
**Current public release:** v6.7.0  
**Repository:** https://github.com/StudioKeppi/Kepveil  
**Official ZIP:** https://github.com/StudioKeppi/Kepveil/releases/download/v6.7.0/KEPVEIL_StudioKeppi_v6.7.0_EXTENSAO.zip

## 1. Register the developer account

- Sign in at https://chrome.google.com/webstore/devconsole with the intended institutional Google account.
- Accept the developer terms and pay the one-time registration fee shown by Google (typically US$5).
- Enable 2-Step Verification on the publishing account.
- Complete any identity/trader details requested by the dashboard.

This registration and the final submission must be completed from the publisher's Google account. No Chrome Web Store submission has been made.

## 2. Upload the package

In the dashboard choose **Add new item** → **Choose file** and upload the **EXTENSAO.zip** from the v6.7.0 GitHub Release. Do not upload the GitHub "Source code" archive, the project-history ZIP, or an older version.

The ZIP must contain `manifest.json` at the root, plus the `_locales`, `icons`, scripts, style and rule files. Do a last local install and test before submission.

## 3. Listing fields

**Product:** KEPVEIL | Studio Keppi

**Suggested category:** Productivity or Tools, according to options available in the dashboard.

**Single-sentence summary:** One-click local Chrome history control with optional tracker blocking and temporary browsing sessions.

**Detailed public description (English):**

> KEPVEIL gives you straightforward control over local browsing history in Google Chrome. Toggle history cleanup with one click on the toolbar icon, with cleanup limited to the current day. Optional commercial tracker filtering includes additional rule layers, site exceptions and one-hour pauses. You can also use a separate temporary incognito window when you need a distinct browsing session. Your normal-profile cookies, passwords and saved logins are not intentionally removed. KEPVEIL does not send browsing history to Studio Keppi servers. It is not a VPN or an anonymity service and cannot hide activity from network administrators, employers, internet providers, websites or online accounts.

**Homepage:** https://github.com/StudioKeppi/Kepveil

**Support:** https://github.com/StudioKeppi/Kepveil/issues

**Privacy policy:** https://github.com/StudioKeppi/Kepveil/blob/main/PRIVACY.md

Avoid keyword stuffing, claims of total invisibility and promises that all trackers are blocked.

## 4. Privacy tab: single purpose and permissions

**Single purpose:** Local browsing privacy controls inside Chrome: today-only history cleanup, optional tracker filtering and separate temporary sessions.

Verify the code before using these suggested explanations:

| Permission | Reason |
| --- | --- |
| `history` | Detect new local visits and remove visits from the permitted time range when ON. |
| `browsingData` | Carry out user-selected history cleanup with a date limit. |
| `storage` | Store local preferences, temporary session state and site exceptions. |
| `alarms` | Schedule local maintenance and expiration of temporary pauses. |
| `windows` | Open and close the optional temporary incognito window on user request. |
| `declarativeNetRequest` | Apply optional browser-native rules against listed third-party tracker domains. |

**Remote code:** The code is packaged locally. If the packaged release has no remotely executed scripts, declare **No remotely hosted code**.

**Data practices:** Declare local handling of browsing history accurately. No history is transmitted to Studio Keppi by design. Carefully check the dashboard wording for data access, collection and storage, and ensure disclosures match `PRIVACY.md`. Do not make unsupported blanket claims.

**Limited Use:** Follow Google's Chrome Web Store User Data Policy and all certifications that apply. These entries require the publisher's review and declaration.

## 5. Visual assets

- Extension icon: 128 × 128 PNG (already packaged; verify Chrome's padding requirements).
- Actual screenshots of the current **v6.7.0** interface: at least one 1280 × 800 or 640 × 400, maximum five. Use actual Chrome captures, not fictional interface renders.
- Small promotional image: 440 × 280 PNG/JPG. Prepare as real marketing artwork and avoid fake UI screenshots.
- Optional marquee promotional image: 1400 × 560.
- Never show personal browsing history, credentials, WhatsApp messages or HAR content.

The repository banner can be a starting point for the branding, but the Web Store images still need their required dimensions.

## 6. Internationalization

The extension contains ten Chrome locales (`pt_BR, en, es, fr, de, it, ru, zh_CN, ja, ko`). In the Store Listing language picker, provide localized descriptions for each locale. Store listing localization is **separate from the extension UI**. Screenshots can also be localized, but promotion tiles cannot.

For first review, ensure English and Brazilian Portuguese are complete and add the other eight with accurate descriptions before claiming fully localized Store pages. Keep feature claims identical across languages.

## 7. Submission

After completing Store Listing, Privacy, Distribution and optional Test instructions, click **Submit for Review** in the Chrome Web Store dashboard. Google's review controls final approval and can take days to weeks.

The Chrome Web Store URL should be added to the GitHub README only after publication is approved.

## Sources

- Registration: https://developer.chrome.com/docs/webstore/register
- Upload: https://developer.chrome.com/docs/webstore/publish
- Listing and localization: https://developer.chrome.com/docs/webstore/cws-dashboard-listing
- Permissions and declarations: https://developer.chrome.com/docs/webstore/cws-dashboard-privacy
- Images: https://developer.chrome.com/docs/webstore/images
- Program policies: https://developer.chrome.com/docs/webstore/program-policies/policies
