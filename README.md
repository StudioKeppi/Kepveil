# KEPVEIL

**Your browser. Your choice.**  
A Chrome extension by **Studio Keppi**.

KEPVEIL is a lightweight, local-first Chrome extension for one-click browsing history control, temporary browsing sessions, and optional commercial tracker blocking.

### Features

- One-click **ON/OFF** from the toolbar icon, including distinct icon colors.
- Local history cleanup restricted to **today**. Older history is preserved by design.
- No deletion of cookies, passwords, cache, or saved logins in the normal profile.
- Optional temporary incognito window, without changing existing browser accounts.
- Optional tracker blocking, with three rule groups, allowlisted sites, and one-hour pauses.
- Offline HAR comparison utility and a diagnostics page.
- No collection or transmission of browsing history to Studio Keppi.

**Important:** KEPVEIL does **not** make users invisible to employers, network operators, administrators, websites or connected accounts. It does not bypass company network controls.

### Installation

After the first release is published:

1. Download the release ZIP and extract it to a permanent folder.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Choose **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Pin KEPVEIL; click the toolbar icon to toggle ON/OFF.
5. Open **Details → Extension options** for optional features.

### Code and status

The first public version is **v6.6.0**. The source archive is being imported; publishing is complete only when the source files, automated tests and a GitHub Release are visible here.

The core implementation uses Chrome Manifest V3 and the official `chrome.history` and `declarativeNetRequest` APIs.

### Privacy and license

See [PRIVACY.md](PRIVACY.md). © 2026 Studio Keppi. **All rights reserved**. Publicly viewable source does not imply permission to reuse or redistribute it.

**Publisher:** [Studio Keppi](https://github.com/StudioKeppi). Product name availability is not a formal trademark clearance.
