---
title: TV桌面版 (Mac / Win)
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

# TV桌面版 (Mac / Win) <Badge text="v1.0.3" type="tip" vertical="middle" />

**Alist-TV 桌面版（macOS / Windows）** 是 Alist 官方生态面向个人电脑打造的私人影院与无损音乐播放器，基于 Tauri v2 + React 与**内置官方 Alist v3.70.0 Go 内核**构建。

无需额外部署 NAS 或 Docker，安装后即可直接挂载本地电影 / 音乐目录或主流网盘，自动构建影院墙、发现专题海报墙，并配备 Apple Music 级逐字流光歌词与 3D 黑胶全屏音乐舞台。

## 下载

当前最新版本：**`v1.0.3`**（macOS 已通过 Apple Developer ID 官方签名与公证；Windows 直接内置原生 `mpv` 硬解引擎；双端均支持 Ed25519 在线自动更新）。请根据操作系统选择对应安装包：

| 文件名 | 适用系统 / 架构 | 版本说明 | 大小 | 下载地址 |
| --- | --- | --- | --- | --- |
| `AlistTV-PC-v1.0.3-macOS-arm64.dmg` | macOS (Apple Silicon `arm64`) | **推荐 Mac**：适用于 M1 / M2 / M3 / M4 芯片 Mac，已通过 Apple 签名与公证，内置 Alist v3.70.0 内核与在线自动更新 | 32.4 MB | [立即下载](https://alist.bugotech.cn/downloads/AlistTV-PC-v1.0.3-macOS-arm64.dmg) |
| `AlistTV-PC-v1.0.3-Windows-x64-setup.exe` | Windows 10 / 11 (`x64`) | **推荐 Windows**：标准安装向导，内置原生 `mpv` 硬解引擎与 Alist v3.70.0 内核，支持在线自动更新 | 60.1 MB | [立即下载](https://alist.bugotech.cn/downloads/AlistTV-PC-v1.0.3-Windows-x64-setup.exe) |
| `AlistTV-PC-v1.0.3-Windows-x64-portable.zip` | Windows 10 / 11 (`x64`) | 绿色便携版：免安装解压即用，内置原生 `mpv` 硬解引擎与 Alist v3.70.0 Go 内核 | 80.5 MB | [立即下载](https://alist.bugotech.cn/downloads/AlistTV-PC-v1.0.3-Windows-x64-portable.zip) |

::: info 安装提示
- **macOS**：已使用 Apple **Developer ID Application** 证书签名并通过 **Apple 官方公证**（已装订公证票据），双击 DMG 拖入「应用程序」即可直接打开，不会再提示「已损坏 / 无法验证开发者」。
- **Windows**：安装版与便携版均已直接内置原生 `mpv` 硬解引擎（含 Direct3D 着色器依赖），开箱即播 4K/HEVC/MKV/HDR 与杜比音频，无需手动安装。若 Microsoft Defender SmartScreen 提示未识别应用，点击「更多信息 → 仍要运行」即可。
- **SHA-256 校验值**：
  - `AlistTV-PC-v1.0.3-macOS-arm64.dmg`：`cd65ed7f8644ae57d68afa51dc18b0c7d68308185eb736b04d065fcd08767a2a`
  - `AlistTV-PC-v1.0.3-Windows-x64-setup.exe`：`467b744df3a07ccc2a7c9be83c686273de70f9caa807722a065b88f73edddf40`
  - `AlistTV-PC-v1.0.3-Windows-x64-portable.zip`：`e416a7093e8304f172b8223e843213420439e6cbc7860939219a9f3be82ebac6`
:::

## 核心特性

- **内置官方 Alist v3.70.0 内核**：支持本机目录直连挂载、完整网盘挂载向导（阿里云盘、夸克、115、百度网盘、123 云盘、WebDAV、SMB 等），也可使用手机扫码快速挂载与配置备份。
- **影院墙与发现专题**：与 Apple TV / Android TV 同源的 OLED 暗黑影院界面，支持影院墙、发现专题、海报墙多种视图以及多维筛选、剧集分季续播与多片源版本聚合。
- **全屏流光歌词与音乐舞台**：支持无损 FLAC / Hi-Res 播放与自动专辑封面 / 同步歌词刮削；全屏播放提供 Apple Music 级逐字流光歌词、动态歌词秀（16 种编排风格）、3D 黑胶唱片与杂志封面等多种舞台特效。
- **极简快捷键与 OSD 自动隐藏**：支持 `Cmd/Ctrl + K` 全局搜索、`Space` 播放暂停、`1/2/3/4` 切换音乐舞台、方向键快退快进，全屏播放 3.5 秒无操作自动隐藏控制栏。
- **免费使用与自由刮削源**：用户无需支付任何费用即可使用 Alist-TV，付费仅用于官方云端刮削加速服务；可随时在设置中配置第三方兼容刮削服务或直连 TMDB API。

::: tip 关于免费使用与刮削费用说明
- **用户可不支出任何费用使用 Alist-TV**：所有挂载、播放、影院墙与音乐功能本身均不收费。
- **官方刮削服务按需付费**：仅官方免配置云端刮削与高速图床缓存服务需要订阅会员（支持与安卓端相同的激活码 / 扫码开通机制）。
- **支持自配第三方刮削**：在「设置 → 刮削服务器」中切换为第三方兼容刮削服务或直连 TMDB API，即可正常完成刮削并使用全部功能。
:::

## 界面预览

::: tip
点击任意截图可放大查看高清细节。
:::

<div class="tv-gallery">
  <figure class="tv-shot">
    <img src="/img/tv/pc-01-home.webp" alt="Alist-TV PC 首页" loading="lazy" />
    <figcaption>桌面端首页：延续电视端 OLED 影院美学，支持快捷键与全局搜索</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/pc-02-cinema-wall.webp" alt="Alist-TV PC 影院墙" loading="lazy" />
    <figcaption>影院墙与发现专题：多维筛选、高清海报与多网盘来源聚合</figcaption>
  </figure>
  <figure class="tv-shot">
    <img src="/img/tv/pc-03-music-stage.webp" alt="Alist-TV PC 全屏流光歌词舞台" loading="lazy" />
    <figcaption>全屏音乐舞台：逐字流光歌词、动态歌词秀与多种沉浸式视觉特效</figcaption>
  </figure>
</div>

## 适用设备

- macOS 12+（Apple Silicon M1 / M2 / M3 / M4）
- Windows 10 / Windows 11（64 位 `x64`）

::: tip 另请参阅
如果你在客厅大屏设备使用，可查看 [安卓TV版](android-tv.md) 或 [Apple TV版](apple-tv.md)。
:::
