---
title: WPS 云盘
icon: iconfont icon-state
order: 289
containerClass: storage-login-guide
category:
  - Guide
tag:
  - Storage
  - Guide
  - "本地代理"
sticky: true
star: true
---

# WPS 云盘

请使用包含 WPS 驱动和内置登录功能的 AList 版本。用手机 WPS 扫码即可挂载金山文档，也可以[手动填写 Cookie](#手动填写-cookie)。

## 登录

进入 AList 管理后台，打开 **存储**，点击 **添加**。

1. 在 **驱动** 中搜索并选择 `WPS (KDocs)`。
2. 在 **显示文件夹名称** 中填写挂载路径，例如 `/WPS`。请使用尚未被其他存储占用的路径。
3. 在 **WPS 扫码登录** 区域点击 **生成二维码**。

![选择 WPS 驱动，填写挂载路径 /WPS，点击生成二维码](/img/drivers/wps/01-add.png)

打开手机 WPS，用 **扫一扫** 扫描 AList 后台生成的二维码，然后在手机上确认登录。如果二维码过期，点击 **刷新二维码** 后重新扫描。

![WPS 扫码界面，右侧显示二维码的剩余有效时间，右上角可刷新](/img/drivers/wps/02-scan.png)

## 配置

看到 **登录成功** 后，滚动到表单底部，确认以下设置，在倒计时结束前点击 **添加**。

- **根文件夹路径** 默认是 `/`，显示所有分组。确认分组名称后，可以按需[挂载子目录](#只挂载一个文件夹)。
- **账号类型**（`Mode`）建议保留 `Auto`。如果 WPS 没有返回账号类型，可选择个人版 `Personal` 或企业版 `Business`。
- **自定义 User-Agent**（`Custom UA`）可留空。如需修改，请在扫码前填写，修改后需要重新扫码。

![WPS 登录成功后，保留根文件夹路径 / 和账号类型 Auto，点击添加](/img/drivers/wps/03-save.png)

回到 AList 首页，打开 **WPS**，应能看到账号下的分组。要上传文件或新建文件夹，请先进入一个有写入权限的分组。

### 只挂载一个文件夹

假设文件保存在 **我的云文档** 分组下的 **工作** 文件夹中。要让 `/WPS` 直接显示 **工作** 里的内容，只需修改根文件夹路径。

1. 在 **存储** 列表中找到 WPS，点击 **编辑**，保留挂载路径 `/WPS`。
2. 将 **根文件夹路径** 改为 `/我的云文档/工作`，点击 **保存**。路径从实际的分组名开始，不要加上 `/WPS`。

![挂载路径仍为 /WPS，根文件夹路径填写 /我的云文档/工作，然后保存](/img/drivers/wps/04-folder.png)

如果提示 `WPS root directory … not found`，将根文件夹路径改回 `/`，保存后重新核对分组名和各级文件夹名。

## 手动填写 Cookie

如果不方便扫码，也可以使用已登录的[金山文档](https://www.kdocs.cn/)网页会话。点击 **手动填写 Cookie**，在 **金山文档 Cookie** 中粘贴该会话的完整 Cookie，确保其中包含 `wps_sid`，再点击 **添加**。

![在金山文档 Cookie 输入框粘贴包含 wps_sid 的完整 Cookie，示例内容已隐藏](/img/drivers/wps/05-cookie.png)

Cookie 可用于访问账号，请勿公开分享。如果存储状态显示 `userNotLogin`，点击该存储的 **编辑**，重新扫码或填写新的 Cookie，再点击 **保存**。
