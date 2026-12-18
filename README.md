<p align="center">
  <img src="./docs/banner-kepveil.svg" alt="KEPVEIL by Studio Keppi: Your browser. Your choice." width="100%">
</p>

<p align="center">
  <strong>One click for local history control. More choice over browser tracking.</strong><br>
  A lightweight, local-first Google Chrome extension by <a href="https://github.com/StudioKeppi">Studio Keppi</a>.
</p>

<p align="center">
  <a href="https://github.com/StudioKeppi/Kepveil/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/StudioKeppi/Kepveil?label=release"></a>
  <img alt="Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest%20V3-344751">
  <img alt="Local first" src="https://img.shields.io/badge/Data-Local%20first-367568">
  <img alt="License" src="https://img.shields.io/badge/License-All%20rights%20reserved-64748b">
</p>

<p align="center">
  <a href="#download-and-installation">Download</a> ·
  <a href="#features">Features</a> ·
  <a href="#frequently-asked-questions">FAQ</a> ·
  <a href="./docs/GUIA_PT_BR.md">Português (Brasil)</a> ·
  <a href="./PRIVACY.md">Privacy</a>
</p>

---

## A lighter way to control your browser

**KEPVEIL** is a Chrome privacy utility that lets you toggle the cleanup of **local browsing history** directly from a toolbar icon. The color changes between **ON** and **OFF**, so you can tell the active mode at a glance.

It also offers optional known-tracker filtering, per-site exceptions, and a temporary incognito session. The extension is designed to operate locally without sending your browsing history to Studio Keppi.

> **Know the limits:** KEPVEIL is **not** an anonymity tool, VPN, firewall bypass, or a way to hide network activity from employers, administrators, websites, or connected accounts. It controls only certain data and requests inside Chrome.

## Download and installation

**[⬇ Download KEPVEIL v6.6.0 from the official GitHub Release](https://github.com/StudioKeppi/Kepveil/releases/latest)**

On the Release page, scroll to **Assets** and download **`KEPVEIL_StudioKeppi_v6.6.0_EXTENSAO.zip`**. Do **not** choose the automatically generated "Source code" ZIP for installation.

<p align="center">
  <img src="./docs/install-steps.svg" alt="Six visual steps for installing KEPVEIL in Chrome" width="100%">
</p>

1. **Download the ZIP** from the [official Release page](https://github.com/StudioKeppi/Kepveil/releases/latest).
2. **Extract it** into a folder you will keep, such as `Documents/KEPVEIL`. Do not run the extension from inside the ZIP.
3. In Chrome, open **`chrome://extensions`**.
4. Turn on **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the extracted folder containing **`manifest.json`**.
6. Click Chrome's puzzle-piece **Extensions** icon and **pin KEPVEIL**.
7. **Click the KEPVEIL icon:** one click activates ON, another deactivates OFF.

**Important:** this is a manual, unpacked extension installation. KEPVEIL is **not currently listed on the Chrome Web Store**. Chrome or company policy may restrict installations on managed computers.

[Detailed guide in Portuguese](./docs/GUIA_PT_BR.md) · [All releases](https://github.com/StudioKeppi/Kepveil/releases)

## Available languages / Idiomas

KEPVEIL v6.7.0 offers a **language selector in Extension options**. It initially follows Chrome's language; choose a different one and the preference is stored locally.

| Language | Code | Language | Code |
|---|---|---|---|
| Português (Brasil) | `pt-BR` | English | `en` |
| Español | `es` | Français | `fr` |
| Deutsch | `de` | Italiano | `it` |
| Русский | `ru` | 简体中文 | `zh-CN` |
| 日本語 | `ja` | 한국어 | `ko` |

Guides: [Português](./docs/GUIA_PT_BR.md) · [English](#download-and-installation) · [Español](./docs/INSTALL_ES.md) · [Français](./docs/INSTALL_FR.md) · [Deutsch](./docs/INSTALL_DE.md) · [Italiano](./docs/INSTALL_IT.md) · [Русский](./docs/INSTALL_RU.md) · [简体中文](./docs/INSTALL_ZH_CN.md) · [日本語](./docs/INSTALL_JA.md) · [한국어](./docs/INSTALL_KO.md).

The main settings controls are translated. Some advanced explanations and Chrome error details may remain in Portuguese in this first multilingual release. Core privacy and cleanup behavior has not changed.

## Features

| Feature | What it does |
| --- | --- |
| **One-click ON/OFF** | Toggles local history cleanup from the toolbar; the icon changes color. |
| **Today-only history control** | Limits automatic and manual history cleanup to the current local day. |
| **Manual cleanup** | Choose the past 15 minutes, past hour, or today (never before today's midnight). |
| **Optional tracker blocking** | Filter selected third-party commercial tracking requests. |
| **Three filtering layers** | 12 basic rules, 9 additional rules, and 8 experimental rules. Extra layers are opt-in. |
| **Site exceptions** | Permanently allow a site or pause filtering for one hour. |
| **Temporary incognito session** | Optionally open a separate incognito window, then close it when turning OFF. |
| **Offline HAR comparison** | Compare sanitized Chrome network reports with `tools/comparar_har.html`. |

### Protecting existing accounts

KEPVEIL **does not intentionally clear cookies, passwords, cache, or saved sign-ins** from your normal Chrome profile. Closing an incognito window clears its local temporary session only after **all** incognito windows are closed; it is not guaranteed remote account logout.

### Tracker blocking is optional

Basic rules, extra rules, and experimental rules are configurable in **Extensions → KEPVEIL → Details → Extension options** (on some Chrome versions: **Saiba mais → Opções da extensão**).

Blocking may occasionally break site features. Use **Allow this site** or **Pause for 1 hour** when needed. KEPVEIL is not intended to replace a complete blocker such as uBlock Origin Lite or Privacy Badger.

## Quick start after installation

1. Pin the extension and **click the icon** to toggle ON/OFF.
2. Open **Extension options** to turn optional tracker blocking on.
3. Enable additional filters **only if you want them**.
4. If a website has trouble loading, add an exception or pause filtering.
5. For a temporary session, grant incognito permission in Chrome's extension details before enabling that option.

## Frequently asked questions

**Does KEPVEIL delete all my browsing history?**  
No. Its history cleanup is limited to the current local day. However, deleted history entries cannot be recovered, and a visit may occur before it is removed.

**Will it sign me out of Gmail or WhatsApp Web?**  
It does not intentionally delete normal-profile cookies or saved logins. Temporary incognito windows are separate, and closing them is not the same as disconnecting a device from an online account.

**Can my employer, network administrator, or ISP still see activity?**  
Yes, depending on their systems. KEPVEIL cannot erase independent network, account, or device logs.

**Are tracking requests completely blocked?**  
No. Filtering targets a finite list of known third-party domains and cannot stop every tracker. The local diagnostic checks rules, not network-wide privacy.

**Is it open source?**  
The source is public for inspection, but **all rights are reserved**. The repository does not grant a general redistribution or modification license. See [LICENSE](./LICENSE).

**Does KEPVEIL upload browsing data?**  
The extension does not send browsing history to Studio Keppi servers. Review the [privacy policy](./PRIVACY.md) and browser permission prompts.

**How do I update?**  
Download the newer official ZIP, extract it, and update the unpacked extension in `chrome://extensions`. Keep your installation folder in a stable location.

## Test and development

**Public version:** v6.7.0 · **Chrome Manifest V3** · **Interface:** Portuguese (Brazil).

The GitHub Actions test suite includes **46 automated checks** using mocked browser APIs. Selected browsing behavior was also tested manually. These tests are not a guarantee of anonymity or universal website compatibility.

For local tests with Node.js 22+:

```bash
node --check background.js
node --check opcoes.js
node --test tests/background.test.cjs tests/interface.test.cjs
```

The distribution ZIP is available as a GitHub [Release asset](https://github.com/StudioKeppi/Kepveil/releases/latest), while this repository contains the source, tests, design assets and documentation.

## Documentation and links

- [Guia de instalação em português](./docs/GUIA_PT_BR.md)
- [Release notes](./docs/RELEASE_NOTES.md)
- [Privacy policy](./PRIVACY.md)
- [Changelog](./docs/CHANGELOG.md)
- [Chrome Web Store preparation](./docs/CHROME_WEB_STORE.md)
- [Repository discovery and topics](./docs/GITHUB_DISCOVERY.md)
- [Studio Keppi](https://github.com/StudioKeppi)

## Developed by Studio Keppi

**KEPVEIL** is a digital utility by **[Studio Keppi](https://github.com/StudioKeppi)**. The visual design uses slate, off-white and restrained green accents.

**Discoverability:** Chrome extension · privacy extension · browsing history cleaner · browser privacy · tracker blocker · anti-tracking · temporary browsing · Manifest V3 · HAR analyzer · local-first.

© 2026 Studio Keppi. **All rights reserved.** [License](./LICENSE).

---

<!-- StudioKeppi shared signature -->
<p align="center">
  <a href="https://github.com/StudioKeppi"><img src="https://avatars.githubusercontent.com/u/368084327?v=4" alt="StudioKeppi avatar" width="64" height="64"></a><br>
  <strong><a href="https://github.com/StudioKeppi">StudioKeppi</a></strong><br>
  <sub>ARCHITECTURE · DESIGN · TECHNOLOGY</sub>
</p>
<!-- /StudioKeppi shared signature -->
