---
title: Apple TV版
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

# Apple TV版 <Badge text="v1.1.3" type="tip" vertical="middle" />

**Alist-TV（Apple TV 版）** 是 Alist 官方生态专为 `tvOS` 打造的原生客厅影院级海报墙影视中心，采用 SwiftUI 与 tvOS Focus Engine 原生开发。

支持**内置官方 Alist v3 内核（零外部依赖，手机扫码直连挂载）**与**外接任意 Alist 服务器**双模融合，并针对 Apple TV 生态深度适配 **iCloud 配置自动容灾热备**，带来纯净流畅的大屏观影体验。

## 下载

当前 App Store 最新版本：**`v1.1.3`**（`tvOS 16.0+`，`159.3 MB`），已正式上架 Apple TV App Store：

| 版本 / 平台 | 适用设备 | 大小 | 下载地址 |
| --- | --- | --- | --- |
| **AlistTV**（`v1.1.3` · `tvOS`） | Apple TV HD / Apple TV 4K（`tvOS 16.0+`） | 159.3 MB | [App Store](https://apps.apple.com/app/id6844621763) |

::: info 下载与费用说明
- **直接搜索安装**：在 Apple TV 上打开 **App Store** 搜索 **`AlistTV`** 即可下载，或在 iPhone / Mac 浏览器中打开 [App Store 商品页](https://apps.apple.com/app/id6844621763)。
- **买断制与官方刮削**：Apple TV 版为 App Store 一次性付费下载（美区 `$3.99`，各区价格略有差异），**官方云端刮削加速服务不另收费**。
- **多语言支持**：支持跟随系统、简体中文、繁體中文、English、日本語、한국어。
- **区服提示**：由于中国大陆区暂未开放 tvOS App Store，请在 Apple TV 登录美区 / 港区 / 日区 / 台区等非中国大陆区 Apple ID 下载。
:::

## 核心特性

- **双模融合，开箱即用或外接随心选**：支持内置裁剪版官方 Alist v3 核心，装完即可通过手机扫码挂载阿里云盘、夸克网盘、115、百度网盘、123 云盘、WebDAV、SMB 等常见网盘；已有 NAS / 软路由部署 Alist 的用户也可一键切换或混用外部 Alist 实例。
- **原生 tvOS 10-Foot 影院体验**：基于 SwiftUI 与 tvOS Focus Engine 构建，深度适配 Siri Remote 遥控器焦点动效，提供动态氛围光 Hero 展台、媒体库多维筛选、多网盘同片自动聚合与版本切换、分季选集与继续观看。
- **手机扫码极速挂载**：电视端展示局域网二维码与一次性安全 PIN 码（支持 `http://alist-tv.local:18080`），用 iPhone 或电脑浏览器即可快速添加网盘与媒体库目录，彻底告别电视遥控器打字。
- **iCloud 配置自动容灾热备**：针对 tvOS 系统可能自动清理 `Caches` 空间的特性，自动加密热备网盘挂载配置至 iCloud，启动时毫秒级无感恢复，彻底解决清理缓存导致挂载丢失的问题。
- **防风控智能刮削引擎**：默认接入官方无状态元数据加速服务（免填 TMDB Key），亦支持自定义兼容刮削服务器或直连 TMDB API；优先读取本地 `.nfo` / 海报，按网盘源独立限流防风控，支持一键修正刮削并永久锁定。
- **高规格视频播放与直链无感续播**：融合 tvOS 原生播放能力并支持接驳专业播放引擎（如 KSPlayer / Metal 硬件加速），支持 4K HDR、多音轨、内封/外挂字幕与在线字幕搜索，遇到网盘 302 直链过期时静默刷新并无缝续播。

## 界面预览

::: tip
以下均为 Apple TV (`tvOS`) 原生端实机画面，点击任意截图可放大查看高清细节。
:::

<figure class="tv-shot tv-shot-hero">
  <img src="/img/tv/apple-tv/01-home-cinema.webp" alt="Apple TV 首页影院海报墙" loading="lazy" />
  <figcaption>首页影院海报墙：tvOS 悬浮毛玻璃导航栏、动态氛围光展台、4K/HDR/DTS-HD 标识与继续观看</figcaption>
</figure>

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/02-library-wall.webp" alt="Apple TV 媒体库海报墙" loading="lazy" />
    <figcaption>媒体库海报墙：6 列高清海报网格、多维分类筛选、搜索与多源角标</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/03-media-detail-movie.webp" alt="Apple TV 电影详情页" loading="lazy" />
    <figcaption>电影详情页：ClearLogo 片名、4K HDR REMUX 规格、多版本一键切换与演职员表</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/03b-media-detail-series.webp" alt="Apple TV 剧集详情页" loading="lazy" />
    <figcaption>剧集详情页：多季切换、分集剧照与简介、多网盘聚合与智能续播建议</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/04-player-4k-osd.webp" alt="Apple TV KSPlayer 4K 播放界面" loading="lazy" />
    <figcaption>KSPlayer 4K 播放界面：Metal 硬件加速解码与 Siri Remote 简洁 OSD 控制栏</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/05-player-subtitles.webp" alt="Apple TV 字幕管理与在线搜索" loading="lazy" />
    <figcaption>字幕管理抽屉：毛玻璃侧栏支持在线字幕搜索、内封/外挂轨道切换与字幕延迟微调</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/06-player-decoder.webp" alt="Apple TV 解码模式与直链刷新" loading="lazy" />
    <figcaption>解码与倍速抽屉：Metal 硬解 / FFmpeg 软解热切、倍速控制与 Alist 302 直链不断流刷新</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/07-alist-drives.webp" alt="Apple TV 存储源直览" loading="lazy" />
    <figcaption>存储源直览：内置官方 Alist v3 内核或外接 Alist 实例，直接浏览网盘目录文件</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/08-qr-pairing.webp" alt="Apple TV 手机扫码连接" loading="lazy" />
    <figcaption>扫码连接：局域网扫码 + 一次性 PIN 码极速挂载，内置 AES-256 iCloud 加密容灾保护</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/09-settings-metadata.webp" alt="Apple TV 刮削设置" loading="lazy" />
    <figcaption>刮削设置：支持官方在线刮削（gx.alistgo.com）、第三方兼容服务与仅本地模式自由切换</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/apple-tv/09b-settings-icloud.webp" alt="Apple TV iCloud 加密备份" loading="lazy" />
    <figcaption>iCloud 加密容灾备份：AES-256-GCM 加密配置快照，一键备份与无感恢复</figcaption>
  </figure>
</div>

## 适用设备

- Apple TV HD / Apple TV 4K（推荐 `tvOS 16.0` 及以上系统）
- 完整支持 Siri Remote 遥控器操作与 iCloud 配置自动热备恢复

::: tip 另请参阅
如果你使用的是安卓智能电视或电视盒子，可查看 [安卓TV版](android-tv.md)；如果在电脑上使用，可查看 [TV桌面版 (Mac / Win)](pc-tv.md)。
:::
