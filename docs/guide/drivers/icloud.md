---
title: iCloud Drive
icon: iconfont icon-state
order: 290
category:
  - Guide
tag:
  - Storage
  - Guide
  - "302"
sticky: true
star: true
---

# iCloud Drive

Mounts Apple iCloud Drive. Works with [iCloud.com](https://www.icloud.com) accounts and with mainland China accounts on [iCloud.com.cn](https://www.icloud.com.cn). iCloud Photos is not supported.

:::tip
Requires an AList version with sign-in on the storage page ([AlistGo/alist#9715](https://github.com/AlistGo/alist/pull/9715)).
:::

## Before you start

- Use the Apple ID's **regular password**. App-specific passwords do not work.
- **Mainland China accounts**: sign in once at [iCloud.com.cn](https://www.icloud.com.cn) in a browser and accept the iCloud terms. Until you do, Apple does not issue web credentials, and AList shows `Apple wants this Apple ID to finish a step on https://www.icloud.com.cn first`.
- **Advanced Data Protection (ADP)**: on the iPhone, open **Settings → your name → iCloud** and turn on **Access iCloud Data on the Web**.

## Sign in

1. Open the AList admin panel, go to **Storage**, click **Add**, and choose the `iCloudDrive` driver.
2. Fill in a mount path, for example `/iCloud`.
3. Fill in **Apple ID** and **Password**. For a mainland China account, set **Region** to `china`; AList usually detects it anyway.
4. In the sign-in panel at the top of the form, click **Sign in with Apple ID**.
5. Your trusted device shows a 6-digit code. Enter it in the panel and submit. If no code appears, click **Send the code by SMS** and enter the code from the text message.
6. With ADP turned on, approve the web access request on a trusted device. The panel continues by itself.

The storage is saved as soon as you are signed in. If the mount path is still empty, the panel asks you to fill it in and click **Add** before the countdown ends.

:::warning
Signing in stores a trust token that lasts about 30 days. When it expires the storage shows an error: click **Edit** on the storage and sign in again in the panel. Expired web sessions in between need nothing from you; AList renews them with the trust token.
:::

## Config

### Root folder ID

Defaults to `FOLDER::com.apple.CloudDocs::root`, the whole iCloud Drive. Usually leave it as is.

### Apple ID / Password

The Apple ID (email or phone number) and its regular password.

### Region

`global` for iCloud.com accounts, `china` for iCloud.com.cn accounts.

### Trust token / Cookies

Filled in when you sign in. Do not edit them.

### Client ID

The iCloud web client ID. Keep the default.

### PCS wait seconds

ADP accounts only: how long to wait for approval on a trusted device. Defaults to 60 seconds.

## Supported operations

| Operation | Notes |
| --- | --- |
| List, download | Supported; downloads redirect (302) to iCloud's signed link by default |
| Make folder, rename, move | Supported |
| Delete | Supported; files go to iCloud's "Recently Deleted" |
| Upload | Supported as a whole-file upload; a file with the same name is replaced |
| Copy | iCloud has no copy API, so AList downloads the file and uploads it again |

## FAQ

- **An empty (0-byte) file does not download**: iCloud gives no working link for empty files, so AList serves them through its own proxy. Turn on **Web proxy** in the storage settings, otherwise the download fails with `proxy not allowed`.
- **`Missing X-APPLE-WEBAUTH-TOKEN cookie`, or a request to finish a step first**: see [Before you start](#before-you-start). Sign in to iCloud on the web, accept the terms, then edit the storage in AList and sign in again.

## The Default Download Method Used

```mermaid
---
title: Which download method is used by default?
---
flowchart TB
    style a1 fill:#bbf,stroke:#f66,stroke-width:2px,color:#fff
    style a2 fill:#ff7575,stroke:#333,stroke-width:4px
    subgraph ide1 [ ]
    a1
    end
    a1[302]:::someclass====|default|a2[user equipment]
    classDef someclass fill:#f96
    c1[local proxy]-.alternative.->a2[user equipment]
    b1[Download proxy URL]-.alternative.->a2[user equipment]
    click a1 "../drivers/common.html#webdav-policy"
    click b1 "../drivers/common.html#webdav-policy"
    click c1 "../drivers/common.html#webdav-policy"
```
