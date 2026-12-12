---
title: 安卓TV版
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

# 安卓TV版 <Badge text="敬请期待" type="warning" vertical="middle" />

**Alist-TV（Android TV 版）** 是 Alist 官方生态面向客厅大屏打造的开源海报墙影视中心，适用于智能电视、电视盒子与智能投影仪等 Android TV / Google TV 设备。

无需额外部署 NAS 或独立服务器，安装后即可直接启用**内置官方 Alist v3 内核**，用手机扫码挂载网盘并自动生成 4K 影院级海报墙；已有 NAS / 软路由部署 Alist 的用户，也可以一键关闭内置内核或自由混用外部 Alist 实例。

## 下载

::: info 发布状态
Android TV 正式安装包正在打磨与适配中，发布后将在此处提供官方直链下载。
:::

| 版本 / 平台 | 适用架构 | 下载地址 |
| --- | --- | --- |
| Android TV 安装包（APK） | ARM64 / ARMv7 | **敬请期待** |

## 核心特性

- **双模融合，小白与 NAS 玩家通吃**：默认内置裁剪版官方 Alist v3 内核，开箱即可挂载阿里云盘、夸克网盘、115、百度网盘、123 云盘、WebDAV、SMB 等常见存储源；同时也支持直接接入或混用已有的外部 Alist 服务器。
- **手机扫码极速挂载**：电视端自动生成局域网二维码与一次性安全 PIN 码（支持访问 `http://alist-tv.local:18080`），用手机浏览器扫码即可完成网盘挂载、夸克扫码登录、媒体库目录勾选与快照备份，告别遥控器繁琐输入。
- **客厅 10-Foot 影院级海报墙**：基于 Jetpack Compose for TV 原生开发，深度适配遥控器方向键操控，支持动态氛围光 Hero 展台、多维分类筛选、多网盘同片自动聚合与版本切换、分季选集与继续观看。
- **防风控智能刮削引擎**：提供官方无状态元数据加速服务（**需付费使用**，免填 TMDB Key），同时也完全支持在设置中自由切换为**自定义兼容刮削服务器**、**直连 TMDB API** 或优先读取本地 `.nfo` / 海报；按网盘源独立限流防风控，支持一键手动修正刮削并永久锁定。
- **双核专业播放器与 4K 流畅解码**：内置 **libmpv 影院内核** 与 **Media3 (ExoPlayer)** 双播放引擎热切，支持硬解 / 软解切换、倍速播放、内封 / 外挂字幕以及在线字幕搜索下载；遇到网盘 302 直链过期时自动无感刷新并恢复播放进度。
- **本地持久化与轻 NAS 能力**：支持 Android TV 前台服务托管、配置本地持久化与一键快照备份，可兼作局域网轻量 Alist 节点。

::: tip 关于刮削服务器与费用说明
- **官方刮削服务器需要付费**：App 内置的官方元数据刮削加速服务（免填 TMDB Key、高速图床缓存等）属于付费服务。
- **不付费也可正常使用**：你可以随时在 App 的「设置 → 刮削服务器」中切换为**自己的自建 / 第三方兼容刮削服务器**、**直连 TMDB API v3**（使用自己的 TMDB Key 与可选反代域名），或直接使用本地 `.nfo` 与海报文件；网盘挂载、海报墙与 4K 播放等核心功能在不付费的情况下均可正常使用。
:::

## 界面预览

::: tip
点击任意截图可放大查看高清细节。
:::

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/01-home-cinema.webp" alt="首页影院海报墙" loading="lazy" />
    <figcaption>首页影院海报墙：动态氛围光展台、4K/Atmos 标识、继续观看与最近入库</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/02-library-wall.webp" alt="媒体库海报墙" loading="lazy" />
    <figcaption>媒体库海报墙：多维分类筛选、片名/演员搜索与来源标签展示</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/03-media-detail-movie.webp" alt="电影详情页" loading="lazy" />
    <figcaption>电影详情页：ClearLogo 片名、剧情简介、多网盘规格信息、演职员表与修正刮削</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/03b-media-detail-series.webp" alt="剧集详情页" loading="lazy" />
    <figcaption>剧集详情页：多季切换、分集缩略图与简介、智能续播建议</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/04-player-4k-osd.webp" alt="4K 播放器界面" loading="lazy" />
    <figcaption>4K 硬解播放器：专为电视遥控器设计的简洁 OSD 控制栏</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/05-player-subtitles.webp" alt="字幕选择与在线搜索" loading="lazy" />
    <figcaption>字幕管理：支持内封/外挂字幕自由切换，以及在线搜索并下载字幕</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/06-player-decoder.webp" alt="解码与播放引擎热切" loading="lazy" />
    <figcaption>播放引擎热切：libmpv / Media3 热切自动续播、硬软解切换、倍速与 302 直链刷新</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/07-alist-drives.webp" alt="网盘文件直览" loading="lazy" />
    <figcaption>网盘直览：内置 Alist v3 内核或外接 Alist 实例，直接浏览网盘目录文件</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/08-qr-pairing.webp" alt="手机扫码极速挂载" loading="lazy" />
    <figcaption>手机扫码挂载：局域网扫码 + 一次性安全 PIN 码，手机端轻松挂载与备份配置</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/09-settings.webp" alt="设置与刮削服务器配置" loading="lazy" />
    <figcaption>设置中心：支持按需选择官方加速刮削源（付费）、自定义刮削服务或直连 TMDB，自由配置播放器与内核</figcaption>
  </figure>
</div>

## 适用设备

- Android TV / Google TV 智能电视、电视盒子、智能投影仪等安卓大屏设备
- 支持 `ARM64` 与 `ARMv7` 处理器架构，原生适配遥控器方向键操作

::: tip 另请参阅
如果你使用的是 Apple TV，可查看 [Apple TV版](apple-tv.md)。
:::
