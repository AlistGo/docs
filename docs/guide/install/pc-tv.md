---
title: TV Desktop (Mac / Win)
icon: fa-solid fa-desktop
order: 6.4
category:
  - Guide
tag:
  - Install
  - Guide
  - Desktop
  - macOS
  - Windows
sticky: true
star: true
---

# TV Desktop (Mac / Win) <Badge text="v1.0.3" type="tip" vertical="middle" />

**Alist-TV Desktop (macOS / Windows)** is the official desktop cinema wall and lossless music player in the Alist ecosystem, built with Tauri v2, React, and an **embedded official Alist v3.70.0 Go core**.

No separate NAS or Docker setup is required—mount local movie/music folders or cloud drives directly, browse a 4K cinema poster wall and curated Discover shelves, and enjoy Apple Music-style fluid word-by-word lyrics and a 3D vinyl fullscreen stage.

## Download

Latest version: **`v1.0.3`** (macOS is Developer ID signed & Apple notarized; Windows bundles native `mpv` hardware decoding; both support Ed25519 online auto-update). Choose the package for your operating system:

| Filename | OS / Architecture | Description | Size | Download |
| --- | --- | --- | --- | --- |
| `AlistTV-PC-v1.0.3-macOS-arm64.dmg` | macOS (Apple Silicon `arm64`) | **Recommended for Mac**: For M1 / M2 / M3 / M4 Macs, Apple Developer ID signed & notarized, embedded Alist v3.70.0 core & online auto-update | 32.4 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-PC-v1.0.3-macOS-arm64.dmg) |
| `AlistTV-PC-v1.0.3-Windows-x64-setup.exe` | Windows 10 / 11 (`x64`) | **Recommended for Windows**: Standard installer with bundled native `mpv` hardware decoder, Alist v3.70.0 core & online auto-update | 60.1 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-PC-v1.0.3-Windows-x64-setup.exe) |
| `AlistTV-PC-v1.0.3-Windows-x64-portable.zip` | Windows 10 / 11 (`x64`) | Portable edition: extract and run with bundled native `mpv` hardware decoder & embedded Alist v3.70.0 Go core | 80.5 MB | [Download](https://alist.bugotech.cn/downloads/AlistTV-PC-v1.0.3-Windows-x64-portable.zip) |

::: info Installation Notes
- **macOS**: Signed with an Apple **Developer ID Application** certificate and **Apple notarized** (with stapled ticket)—simply open the DMG, drag `Alist-TV` to Applications, and launch directly with no Gatekeeper warning.
- **Windows**: Native `mpv` hardware decoding (`mpv.exe` + Direct3D shaders) is bundled out of the box—no manual `winget` installation needed. If Microsoft Defender SmartScreen shows a prompt, click **More info → Run anyway**.
- **SHA-256 Checksums**:
  - `AlistTV-PC-v1.0.3-macOS-arm64.dmg`: `cd65ed7f8644ae57d68afa51dc18b0c7d68308185eb736b04d065fcd08767a2a`
  - `AlistTV-PC-v1.0.3-Windows-x64-setup.exe`: `467b744df3a07ccc2a7c9be83c686273de70f9caa807722a065b88f73edddf40`
  - `AlistTV-PC-v1.0.3-Windows-x64-portable.zip`: `e416a7093e8304f172b8223e843213420439e6cbc7860939219a9f3be82ebac6`
:::

## Key Features

- **Embedded Alist v3.70.0 Core**: Mount local folders directly or use the full cloud drive wizard (Aliyundrive, Quark, 115, Baidu, 123Pan, WebDAV, SMB, etc.), plus LAN mobile QR pairing.
- **Cinema Wall & Discover**: Same OLED cinema design language as Apple TV and Android TV, with Cinema Wall, Discover, and Poster Wall views, rich filtering, season/episode tracking, and multi-source aggregation.
- **Fullscreen Fluid Lyrics & Music Stage**: Lossless FLAC / Hi-Res playback with automatic album cover and synced lyrics scraping, featuring Apple Music-style fluid word-by-word lyrics, Kinetic Lyrics (16 choreography styles), 3D Vinyl, and Editorial Magazine stages.
- **Keyboard Shortcuts & Auto-Hiding OSD**: `Cmd/Ctrl + K` global search, `Space` play/pause, `1/2/3/4` to switch music stages, arrow keys to seek, and 3.5s OSD auto-hide during fullscreen playback.
- **Free to Use with Custom Scrapers**: You can use Alist-TV without paying anything—fees only cover the optional official cloud scraping service, and you can freely configure a third-party compatible scraper or direct TMDB API.

::: tip Free Usage & Official Scraper Notice
- **Zero cost to use Alist-TV**: Core mounting, playback, cinema wall, and music features are free to use.
- **Official scraper is optional & paid**: Only the managed official cloud metadata & artwork acceleration service requires a subscription.
- **Bring your own scraper**: Configure a compatible third-party scraper server or your own TMDB API key in **Settings → Scraper Server** to use Alist-TV normally without paying.
:::

## Screenshots

::: tip
Click any screenshot to view it full-screen.
:::

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/pc-01-home.webp" alt="Alist-TV Desktop Home" loading="lazy" />
    <figcaption>Desktop Home: OLED cinema aesthetic with keyboard shortcuts and global search</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/pc-02-cinema-wall.webp" alt="Alist-TV Desktop Cinema Wall" loading="lazy" />
    <figcaption>Cinema Wall & Discover: Multi-dimensional filters, crisp posters, and multi-source badges</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/pc-03-music-stage.webp" alt="Alist-TV Desktop Music Stage" loading="lazy" />
    <figcaption>Fullscreen Music Stage: Fluid word-by-word lyrics, Kinetic Lyrics choreography, and immersive visuals</figcaption>
  </figure>
</div>

## Supported Systems

- macOS 12+ (Apple Silicon M1 / M2 / M3 / M4)
- Windows 10 / Windows 11 (64-bit `x64`)

::: tip See Also
Using a living-room TV device? Check out [Android TV](android-tv.md) or [Apple TV](apple-tv.md).
:::
