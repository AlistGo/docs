---
title: iCloud 云盘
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

# iCloud 云盘

挂载 Apple 的 iCloud Drive（iCloud 云盘），支持 [iCloud.com](https://www.icloud.com) 账号和中国大陆的 [iCloud.com.cn](https://www.icloud.com.cn)（云上贵州）账号。不支持 iCloud 照片。

:::tip
需要包含存储页登录的 AList 版本（[AlistGo/alist#9715](https://github.com/AlistGo/alist/pull/9715)）。
:::

## 准备

- 使用 Apple ID 的**普通密码**，App 专用密码无法登录。
- **中国大陆账号**：先用浏览器登录一次 [iCloud.com.cn](https://www.icloud.com.cn)，按页面提示同意 iCloud 条款。没有这一步，Apple 不会发放网页登录凭据，AList 会提示 `Apple wants this Apple ID to finish a step on https://www.icloud.com.cn first`。
- **开启了高级数据保护（ADP）**：在 iPhone 的 **设置 → 你的名字 → iCloud** 中打开 **通过网页访问 iCloud 数据**。

## 登录

1. 进入 AList 管理后台，打开 **存储**，点击 **添加**，在 **驱动** 中选择 `iCloudDrive`。
2. 填写挂载路径，例如 `/iCloud`。
3. 填写 **Apple ID** 和 **密码**。中国大陆账号把 **区域** 选为 `china`；大多数情况下 AList 也能自动识别。
4. 在表单顶部的登录面板中点击 **用 Apple ID 登录**（Sign in with Apple ID）。
5. 受信任设备上会弹出 6 位验证码，把它填进登录面板并提交。设备没有弹出时，点击 **改用短信**（Send the code by SMS），填写短信里的验证码。
6. 开启了 ADP 的账号，还要在受信任设备上批准网页访问请求，面板会自动继续。

登录成功后存储会自动保存。如果还没填挂载路径，面板会提示在倒计时内补上，再点击 **添加**。

:::warning
登录后会保存约 30 天有效的信任令牌。到期后存储会报错，点击该存储的 **编辑**，在登录面板中重新登录即可。期间网页会话过期不需要处理，AList 会用信任令牌自动续期。
:::

## 配置项

### 根文件夹 ID

默认是 `FOLDER::com.apple.CloudDocs::root`，即整个 iCloud 云盘，一般不需要修改。

### Apple ID / 密码

登录用的 Apple ID（邮箱或手机号）和普通密码。

### 区域

`global` 为 iCloud.com 账号，`china` 为 iCloud.com.cn 账号。

### 信任令牌 / Cookies

登录成功后自动填写，不要手动修改。

### 客户端 ID

iCloud 网页版的客户端 ID，保持默认。

### PCS 等待秒数

仅开启 ADP 的账号使用：等待受信任设备批准的时间，默认 60 秒。

## 支持的操作

| 操作 | 说明 |
| --- | --- |
| 浏览、下载 | 支持，下载默认 302 到 iCloud 的签名链接 |
| 新建文件夹、重命名、移动 | 支持 |
| 删除 | 支持，文件进入 iCloud 的「最近删除」 |
| 上传 | 支持，整文件上传；同名文件会被替换 |
| 复制 | iCloud 没有复制接口，由 AList 下载后重新上传 |

## 常见问题

- **0 字节文件下载失败**：iCloud 不给空文件提供可用的下载链接，AList 会改走本机代理。请在存储设置中开启 **Web 代理**，否则会提示 `proxy not allowed`。
- **提示 `Missing X-APPLE-WEBAUTH-TOKEN cookie` 或要求完成一步操作**：见上面的[准备](#准备)，用浏览器登录 iCloud 网页版并同意条款后，回到 AList 编辑存储重新登录。

## 默认使用的下载方式

```mermaid
---
title: 默认使用的哪种下载方式？
---
flowchart TB
    style a1 fill:#bbf,stroke:#f66,stroke-width:2px,color:#fff
    style a2 fill:#ff7575,stroke:#333,stroke-width:4px
    subgraph ide1 [ ]
    a1
    end
    a1[302]:::someclass====|默认|a2[用户设备]
    classDef someclass fill:#f96
    c1[本机代理]-.备选.->a2[用户设备]
    b1[代理URL]-.备选.->a2[用户设备]
    click a1 "../drivers/common.html#webdav-策略"
    click b1 "../drivers/common.html#webdav-策略"
    click c1 "../drivers/common.html#webdav-策略"
```
