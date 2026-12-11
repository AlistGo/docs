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

# Apple TV <Badge text="Coming Soon" type="warning" vertical="middle" />

**Alist-TV (Apple TV)** is the official native `tvOS` living-room cinema poster wall and media center for the Alist ecosystem, crafted with SwiftUI and the tvOS Focus Engine.

It supports both a **built-in official Alist v3 core** (zero external dependencies, instant phone QR pairing) and **external Alist servers**, with **automatic iCloud configuration backup & recovery** tailored for tvOS.

## Download

::: info Release Status
The Apple TV (`tvOS`) edition is currently under final polish and testing. App Store / TestFlight distribution links will be published here once released.
:::

| Edition / Platform | Supported Devices | Download |
| --- | --- | --- |
| Apple TV (`tvOS`) | Apple TV HD / Apple TV 4K | **Coming Soon** |

## Key Features

- **Dual-Mode Architecture**: Run the embedded official Alist v3 core directly on Apple TV to mount 40+ cloud drives and WebDAV/SMB shares out of the box, or connect to existing Alist servers on your NAS or router.
- **Native tvOS 10-Foot Experience**: Built with SwiftUI and the tvOS Focus Engine for fluid Siri Remote focus animations, ambient hero banners, category browsing, multi-drive version aggregation, and season/episode management.
- **Instant Phone QR Pairing**: Scan the LAN QR code or open `http://alist-tv.local:18080` with a one-time security PIN on your iPhone or desktop browser to mount storage and configure media folders effortlessly.
- **Automatic iCloud Disaster Recovery**: Automatically backs up encrypted storage mount configurations to iCloud so they restore seamlessly in milliseconds even if tvOS purges `Caches`.
- **Rate-Limit-Safe Smart Scraper**: Connects to the official stateless metadata acceleration service by default (no TMDB key needed), or lets you configure a custom scraper or direct TMDB API. Respects local `.nfo`/posters, applies per-source rate limits, and permanently locks manual match corrections.
- **High-Spec Playback & Seamless Link Refresh**: Combines tvOS native playback with professional player support (such as KSPlayer with Metal acceleration) for 4K HDR, multi-track audio, embedded/external/online subtitles, and automatic silent 302 link refresh without losing your playback position.

## Screenshots

::: info Preview Note
These screenshots showcase the unified Alist-TV 10-Foot living-room UI and core workflows (partially captured on Android TV; the Apple TV edition shares the same visual design and features with native tvOS Focus Engine, playback, and iCloud backup integration). Click any screenshot to zoom in.
:::

<figure class="tv-shot tv-shot-hero">
  <img src="/img/tv/01-home-cinema.webp" alt="Home cinema poster wall" loading="lazy" />
  <figcaption>Home Cinema Wall: Ambient hero banner, 4K/Atmos badges, Continue Watching, and Recently Added</figcaption>
</figure>

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/02-library-wall.webp" alt="Media library poster wall" loading="lazy" />
    <figcaption>Media Library: Category filters, title/cast search, ratings, and source tags</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/03-media-detail-movie.webp" alt="Movie detail page" loading="lazy" />
    <figcaption>Movie Details: ClearLogo artwork, synopsis, multi-source specs, cast, and Fix Match</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/03b-media-detail-series.webp" alt="TV series detail page" loading="lazy" />
    <figcaption>TV Series Details: Multi-season switcher, episode thumbnails & descriptions, and next-episode cue</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/04-player-4k-osd.webp" alt="4K player OSD" loading="lazy" />
    <figcaption>4K Player OSD: Clean living-room playback controls and quick toggles</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/05-player-subtitles.webp" alt="Subtitle selector and online search" loading="lazy" />
    <figcaption>Subtitles: Switch embedded or external tracks and search/download subtitles online</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/07-alist-drives.webp" alt="Alist cloud drives browser" loading="lazy" />
    <figcaption>Direct Drive Browsing: Browse files directly from the built-in Alist v3 core or external Alist servers</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/08-qr-pairing.webp" alt="Phone QR code pairing" loading="lazy" />
    <figcaption>Mobile QR Pairing: Scan in LAN with a one-time PIN to mount drives right from your iPhone</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/09-settings.webp" alt="Settings and scraper sources" loading="lazy" />
    <figcaption>Settings: Configure official accelerated scraper, custom scraper, direct TMDB, and iCloud backup</figcaption>
  </figure>
</div>

## Supported Devices

- Apple TV HD / Apple TV 4K (`tvOS 16.0` or later recommended)
- Full Siri Remote navigation and automatic iCloud configuration backup & recovery

::: tip See Also
Using an Android smart TV or TV box? Check out [Android TV](android-tv.md).
:::
