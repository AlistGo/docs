---
title: Android TV
icon: fa-brands fa-android
order: 6.3
category:
  - Guide
tag:
  - Install
  - Guide
  - Android TV
  - TV
sticky: true
star: true
---

# Android TV <Badge text="v0.1.16" type="tip" vertical="middle" />

**Alist-TV (Android TV)** is the official open-source living-room cinema poster wall and media center for the Alist ecosystem, built for Android TV, Google TV, TV boxes, and smart projectors.

No separate NAS or server is required out of the box—it bundles a **built-in official Alist v3 core** so you can mount cloud drives via phone QR code scanning and build a 4K cinema poster wall in minutes. Users who already run Alist on a NAS or server can also disable the built-in core or freely combine external Alist instances.

## Download

Latest version: **`v0.1.16`**. Choose the APK that matches your TV/box CPU architecture and usage mode:

| Filename | Architecture | Description | Size | Download |
| --- | --- | --- | --- | --- |
| `AlistTV-v0.1.16-arm64-v8a-release.apk` | ARM64 (`arm64-v8a`) | **Recommended**: Includes built-in Alist v3 core; for most modern 64-bit Android TVs & TV boxes | 76.9 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-v0.1.16-arm64-v8a-release.apk) |
| `AlistTV-v0.1.16-armeabi-v7a-release.apk` | ARMv7 (`armeabi-v7a`) | Includes built-in Alist v3 core; for older 32-bit Android TVs & TV boxes | 73.4 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-v0.1.16-armeabi-v7a-release.apk) |
| `AlistTV-v0.1.16-x86_64-release.apk` | x86_64 | Includes built-in Alist v3 core; for x86 TV boxes, emulators, or x86_64 devices | 81.2 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-v0.1.16-x86_64-release.apk) |
| `AlistTV-v0.1.16-storeClient-universal-release.apk` | Universal | **Client-only edition**: Without built-in Alist core; connects to existing external Alist servers (ideal for NAS users) | 144.9 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-v0.1.16-storeClient-universal-release.apk) |

::: info Which APK should I choose?
- **Most users should pick `arm64-v8a`**; if your device reports an incompatible package, use `armeabi-v7a` instead.
- **Embedded core vs. `storeClient`**: Pick one of the first three packages if you want out-of-the-box cloud drive mounting directly on your TV. Pick `storeClient-universal` if you already host Alist on a NAS or server and only need a lightweight external client.
:::

## Key Features

- **Dual-Mode Architecture**: Ships with an embedded official Alist v3 core to mount 40+ storage providers (Aliyundrive, Quark, 115, Baidu, 123Pan, WebDAV, SMB, and more) with zero external dependencies, while also supporting external Alist servers or hybrid setups.
- **Instant Mobile QR Pairing**: Scan the on-screen LAN QR code or visit `http://alist-tv.local:18080` with a one-time PIN from your phone browser to add cloud drives, scan-login Quark, pick media folders, and export configuration snapshots—no tedious remote typing.
- **10-Foot Cinema Poster Wall**: Natively crafted with Jetpack Compose for TV and D-pad navigation, featuring an ambient hero showcase, category filters, automatic cross-drive multi-version aggregation, season/episode browsing, and Continue Watching.
- **Rate-Limit-Safe Smart Scraper**: Offers an optional official stateless metadata acceleration service (**paid**, no TMDB key required), while also letting you freely switch to a **self-hosted / custom compatible scraper server**, **direct TMDB API**, or local `.nfo`/poster files. Applies per-source rate limiting and permanently locks manual match fixes.
- **Triple-Engine Pro Player & 4K Playback**: Hot-switch between **libmpv**, **libVLC** (with MediaCodec direct rendering, adaptive cloud buffering, and HDMI audio passthrough), and **Media3 (ExoPlayer)** with hardware/software decoding, playback speed control, embedded/external subtitles, and online subtitle search & download. Automatically refreshes expired Alist 302 direct links and resumes playback seamlessly.
- **Local Persistence & LAN WebDAV Node**: Managed via Android TV foreground service with persistent local storage, one-click configuration snapshot backup, and optional lightweight LAN Alist node with one-click passwordless read-only WebDAV guest access.

::: tip Scraper Server & Pricing Notice
- **Official scraping server is paid**: The built-in official metadata acceleration server (no TMDB key required, cached high-speed artwork, etc.) requires a paid plan.
- **Fully usable without paying**: You can freely configure your own **self-hosted / third-party compatible scraper server**, switch to **direct TMDB API v3** (with your own TMDB API key and optional reverse proxy), or use local `.nfo` and poster files in **Settings → Scraper Server**. All core features—including cloud drive mounting, poster wall browsing, and 4K playback—work normally without paying.
:::

## Screenshots

::: tip
Click any screenshot to view it full-screen.
:::

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/01-home-cinema.webp" alt="Home cinema poster wall" loading="lazy" />
    <figcaption>Home Cinema Wall: Ambient hero banner, 4K/Atmos badges, Continue Watching, and Recently Added</figcaption>
  </figure>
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
    <figcaption>4K Hardware-Decoded Player: Clean, remote-friendly TV OSD controls</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/05-player-subtitles.webp" alt="Subtitle selector and online search" loading="lazy" />
    <figcaption>Subtitles: Switch embedded or external tracks and search/download subtitles online</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/06-player-decoder.webp" alt="Player engine and decoder switcher" loading="lazy" />
    <figcaption>Engine & Decoder Hot-Switch: Switch libmpv / Media3, HW/SW decode, speed, and refresh 302 links</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/07-alist-drives.webp" alt="Alist cloud drives browser" loading="lazy" />
    <figcaption>Direct Drive Browsing: Browse files directly from the built-in Alist v3 core or external Alist servers</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/08-qr-pairing.webp" alt="Phone QR code pairing" loading="lazy" />
    <figcaption>Mobile QR Pairing: Scan in LAN with a one-time PIN to mount cloud drives and back up snapshots</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/09-settings.webp" alt="Settings and scraper sources" loading="lazy" />
    <figcaption>Settings: Choose between the official accelerated scraper (paid), a custom scraper server, or direct TMDB, plus player and core options</figcaption>
  </figure>
</div>

## Supported Devices

- Android TV / Google TV smart TVs, set-top boxes, and smart projectors
- Supports `ARM64`, `ARMv7`, and `x86_64` architectures with native D-pad remote control navigation

::: tip See Also
Looking for the tvOS edition? Check out [Apple TV](apple-tv.md). On macOS or Windows? Check out [TV Desktop (Mac / Win)](pc-tv.md).
:::
