---
icon: iconfont icon-state
order: 285
category:
  - Guide
tag:
  - Storage
  - Guide
  - "302"
sticky: true
star: true
---

# GuangYaPan

`GuangYaPan` signs in with an SMS code on the storage page. There is no need to save once and then edit and save again.

:::tip
Requires an AList version with sign-in on the storage page ([AlistGo/alist#9715](https://github.com/AlistGo/alist/pull/9715)). Older versions still sign in with two saves.
:::

## Add Method

1. Open the AList admin panel, go to `Storage`, and click `Add`.

![Open Storage and add a driver](/img/drivers/guangyapan/01-storage-add.png)

2. Select `GuangYaPan` as the `Driver`, then fill in the mount path in `Mount path`.

![Select the GuangYaPan driver](/img/drivers/guangyapan/02-select-driver.png)

3. Fill in `Phone number`, for example `+86 13800000000`. Then click **Sign in with SMS code** in the sign-in panel at the top of the form.
4. AList sends an SMS code to that number. Enter the code in the panel and submit. If it does not arrive, click **Resend code**.
5. If GuangYaPan asks for extra verification, the panel shows a link: open it, finish the verification there, then click **Continue** in the panel.

The storage is saved as soon as you are signed in. If the mount path is still empty, the panel asks you to fill it in and click `Add` before the countdown ends.

:::warning
`Access token` and `Refresh token` are saved after signing in and renewed automatically. If they stop working, click `Edit` on the storage and sign in again with SMS in the panel.
:::

## Config

### Phone number

The phone number used for the SMS sign-in; fill it in before you start. For mainland China numbers, use the `+86` country code format.

### Access token / Refresh token

Generated and saved after signing in. Usually leave them alone.

### Device ID

Optional. Generated when empty and saved by the sign-in.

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
