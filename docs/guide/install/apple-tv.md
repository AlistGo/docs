---
title: Apple TV
icon: fa-brands fa-apple
order: 6.4
category:
  - Guide
tag:
  - Install
  - Guide
  - Apple TV
  - tvOS
  - TV
sticky: true
star: true
---

# Apple TV <Badge text="v1.1.3" type="tip" vertical="middle" />

**Alist-TV (Apple TV)** is the official native `tvOS` living-room cinema poster wall and media center for the Alist ecosystem, crafted with SwiftUI and the tvOS Focus Engine.

It supports both a **built-in official Alist v3 core** (zero external dependencies, instant phone QR pairing) and **external Alist servers**, with **automatic iCloud configuration backup & recovery** tailored for tvOS.

## Download

Latest App Store version: **`v1.1.3`** (`tvOS 16.0+`, `159.3 MB`). Available directly on the Apple TV App Store:

| Edition / Platform | Supported Devices | Size | Download |
| --- | --- | --- | --- |
| **AlistTV** (`v1.1.3` · `tvOS`) | Apple TV HD / Apple TV 4K (`tvOS 16.0+`) | 159.3 MB | [App Store](https://apps.apple.com/app/id6844621763) |

::: info App Store Notes
- **Search directly on Apple TV**: Open the **App Store** on your Apple TV and search for **`AlistTV`**, or open the [App Store link](https://apps.apple.com/app/id6844621763) on your iPhone / Mac.
- **Pricing & Official Scraper**: AlistTV for Apple TV is a one-time paid App Store download (`$3.99` USD; regional pricing may vary). The official cloud metadata & artwork scraping service is included at **no extra charge**.
- **Supported Languages**: System default, Simplified Chinese, Traditional Chinese, English, Japanese, and Korean.
- **Region Availability**: Requires a non-Mainland China Apple ID (e.g., US / HK / JP / TW), as the tvOS App Store is not available in Mainland China.
:::

## Key Features

- **Dual-Mode Architecture**: Run the embedded official Alist v3 core directly on Apple TV to mount 40+ cloud drives and WebDAV/SMB shares out of the box, or connect to existing Alist servers on your NAS or router.
- **Native tvOS 10-Foot Experience**: Built with SwiftUI and the tvOS Focus Engine for fluid Siri Remote focus animations, ambient hero banners, category browsing, multi-drive version aggregation, and season/episode management.
- **Instant Phone QR Pairing**: Scan the LAN QR code or open `http://alist-tv.local:18080` with a one-time security PIN on your iPhone or desktop browser to mount storage and configure media folders effortlessly.
- **Automatic iCloud Disaster Recovery**: Automatically backs up encrypted storage mount configurations to iCloud so they restore seamlessly in milliseconds even if tvOS purges `Caches`.
- **Rate-Limit-Safe Smart Scraper**: Connects to the official stateless metadata acceleration service by default (no TMDB key needed), or lets you configure a custom scraper or direct TMDB API. Respects local `.nfo`/posters, applies per-source rate limits, and permanently locks manual match corrections.
- **High-Spec Playback & Seamless Link Refresh**: Combines tvOS native playback with professional player support (such as KSPlayer with Metal acceleration) for 4K HDR, multi-track audio, embedded/external/online subtitles, and automatic silent 302 link refresh without losing your playback position.

## Screenshots

::: tip
All screenshots below are captured natively on Apple TV (`tvOS`). Click any image to view it full-screen.
:::

<figure class="tv-shot tv-shot-hero">
  <img src="/img/tv/apple-tv/01-home-cinema.webp" alt="Apple TV home cinema poster wall" loading="lazy" />
  <figcaption>Home Cinema Wall: Native tvOS glass tab bar, ambient hero banner, 4K/HDR/DTS-HD badges, and Continue Watching</figcaption>
</figure>

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/02-library-wall.webp" alt="Apple TV media library poster wall" loading="lazy" />
    <figcaption>Media Library: 6-column poster wall, category filters, search bar, and multi-source badges</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/03-media-detail-movie.webp" alt="Apple TV movie detail page" loading="lazy" />
    <figcaption>Movie Details: ClearLogo artwork, 4K HDR REMUX specs, multi-version switcher, and full cast</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/03b-media-detail-series.webp" alt="Apple TV series detail page" loading="lazy" />
    <figcaption>TV Series Details: Multi-season switcher, episode stills & descriptions, multi-source aggregation, and next-episode cue</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/04-player-4k-osd.webp" alt="Apple TV KSPlayer 4K player OSD" loading="lazy" />
    <figcaption>KSPlayer 4K Player: Metal hardware decoding with a clean Siri Remote OSD bar</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/05-player-subtitles.webp" alt="Apple TV subtitle drawer" loading="lazy" />
    <figcaption>Subtitles Drawer: Translucent glass panel for online subtitle search, embedded/external tracks, and delay adjustment</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/06-player-decoder.webp" alt="Apple TV decoder and speed drawer" loading="lazy" />
    <figcaption>Decoder & Speed Drawer: Hot-switch Metal HW / FFmpeg SW decode, playback speed, and seamless Alist 302 link refresh</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/07-alist-drives.webp" alt="Apple TV storage browser" loading="lazy" />
    <figcaption>Direct Storage Browser: Browse cloud drives directly via the built-in Alist v3 core or external Alist servers</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/08-qr-pairing.webp" alt="Apple TV phone QR pairing" loading="lazy" />
    <figcaption>Mobile QR Pairing: Scan in LAN with a one-time PIN and built-in AES-256 iCloud backup protection</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/09-settings-metadata.webp" alt="Apple TV metadata settings" loading="lazy" />
    <figcaption>Metadata Settings: Switch between Official Online Metadata (gx.alistgo.com), custom servers, and Local Files Only</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/09b-settings-icloud.webp" alt="Apple TV iCloud backup settings" loading="lazy" />
    <figcaption>iCloud Encrypted Backup: AES-256-GCM encrypted configuration snapshots with one-click backup and restore</figcaption>
  </figure>
</div>

## Supported Devices

- Apple TV HD / Apple TV 4K (`tvOS 16.0` or later recommended)
- Full Siri Remote navigation and automatic iCloud configuration backup & recovery

::: tip See Also
Using an Android smart TV or TV box? Check out [Android TV](android-tv.md). On macOS or Windows? Check out [TV Desktop (Mac / Win)](pc-tv.md).
:::
