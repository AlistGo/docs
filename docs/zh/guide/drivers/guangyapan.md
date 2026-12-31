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

# GuangYaPan（光鸭网盘）

`GuangYaPan` 在存储页内用短信验证码登录，不需要「先保存一次、再编辑保存一次」。

:::tip
需要包含存储页登录的 AList 版本（[AlistGo/alist#9715](https://github.com/AlistGo/alist/pull/9715)）。旧版本仍按两次保存的方式登录。
:::

## 添加方式

1. 进入 AList 管理后台，打开 `存储`，点击 `添加`。

![进入存储并添加驱动](/img/drivers/guangyapan/01-storage-add.png)

2. 在 `驱动` 中选择 `GuangYaPan`，填写要挂载到 AList 的 `显示文件夹名称`。

![选择 GuangYaPan 驱动](/img/drivers/guangyapan/02-select-driver.png)

3. 在 `电话号码` 中填写手机号，格式示例：`+86 13800000000`。然后在表单顶部的登录面板中点击 **短信登录**（Sign in with SMS code）。
4. AList 向该手机号发送短信验证码。把验证码填进登录面板并提交；没收到可以点击 **重新发送**（Resend code）。
5. 如果光鸭要求额外验证，面板会给出验证链接：打开链接完成验证，再回到面板点击 **继续**（Continue）。

登录成功后存储会自动保存。如果还没填挂载路径，面板会提示在倒计时内补上，再点击 `添加`。

:::warning
`访问令牌` 和 `刷新令牌` 会在登录成功后自动保存，并自动续期。如果令牌失效，点击该存储的 `编辑`，在登录面板中重新用短信登录即可。
:::

## 配置项

### 电话号码

短信登录使用的手机号，开始登录前填写。中国大陆手机号建议使用 `+86` 国际区号格式。

### 访问令牌 / 刷新令牌

登录成功后自动生成并保存。通常不需要手动填写。

### 设备 ID

可选。留空时自动生成，并在登录时保存。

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
