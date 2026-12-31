---
# This is the icon of the page
icon: fas fa-robot
# This control sidebar order
order: 14
# A page can have multiple categories
category:
  - Guide
# A page can have multiple tags
tag:
  - Advanced
  - Guide
  - MCP
# this page is sticky in article list
sticky: true
# this page will appear in starred articles
star: true
---

# MCP（Model Context Protocol）

AList 内置了 **MCP（Model Context Protocol）** 服务，允许 AI 助手（如 Claude Desktop、Cursor、Windsurf 或其他支持 MCP 协议的 Agent 客户端）通过标准工具接口安全地浏览、搜索、管理和上传 AList 中挂载的网盘与本地文件。

AList 支持两种 MCP 运行模式：

- **Streamable HTTP 模式**：随 `alist server` 运行在独立端口（默认 `5248`，路径 `/mcp`），适合远程客户端、Docker 部署或多客户端接入。
- **STDIO 模式**：通过 `alist mcp` 子命令以标准输入/输出启动，适合本机桌面端 AI 客户端直接以子进程方式连接已有 AList 实例。

---

## 1. 启用与接入方式

### 1.1 Streamable HTTP 模式

打开 [配置文件](../../config/configuration.md#mcp)（`data/config.json`），将 `mcp.enable` 修改为 `true` 并重启 AList：

```json{2}
  "mcp": {
    "enable": true,
    "port": 5248
  }
```

- `enable`：是否启用 MCP HTTP 服务，默认 `false`。
- `port`：监听端口，默认 `5248`（绑定在 `scheme.address` 上，设为 `-1` 时不启动）。
- 也支持通过环境变量配置：`ALIST_MCP_ENABLE=true`、`ALIST_MCP_PORT=5248`（启动时若带 `--no-prefix` 则为 `MCP_ENABLE`、`MCP_PORT`）。

启动成功后，日志会打印类似 `start MCP server @ 0.0.0.0:5248`，MCP Streamable HTTP 端点地址为：

```text
http://<服务器地址>:5248/mcp
```

**客户端配置示例（Streamable HTTP）**：

```json
{
  "mcpServers": {
    "alist": {
      "url": "http://127.0.0.1:5248/mcp",
      "headers": {
        "Authorization": "Bearer al_mp_你的MCP密钥"
      }
    }
  }
}
```

::: tip
如需公网访问，建议通过 Nginx / Caddy 等反向代理配置 HTTPS，并为 AI 客户端分配独立的最小权限 `al_mp_` MCP Key，避免直接暴露 HTTP 明文端口或管理员全局 Token。
:::

---

### 1.2 STDIO 模式（`alist mcp`）

适合本机 AI 客户端（如 Claude Desktop、Cursor）直接拉起 `alist` 进程：

```bash
alist mcp [--data <数据目录>] [--user <用户名>]
```

- `--data`：指定**已存在的** AList 数据目录（建议使用绝对路径）。未传 `--data` 时，默认读取与 `alist` 可执行文件同级目录下的 `data/config.json`。
- `--user`：执行 MCP 操作所使用的 AList 用户名，默认 `admin`（被禁用的账号无法使用）。

::: warning STDIO 模式注意事项
1. `alist mcp` 必须指向已初始化好的 `config.json` 与已有 SQLite 数据库，**不会**自动创建新配置或新数据库，也不会改写 `config.json`。
2. 启动时会将进程工作目录切换到数据目录的上一级，确保配置中的相对路径（如 `data/data.db`、`data/temp`）始终指向 AList 安装目录，而非 AI 客户端当前打开的项目目录。
3. 即使开启了 `--debug`、`--dev` 或 `--log-std`，日志也会输出到 `stderr`，不会污染 `stdout` 的 MCP JSON-RPC 通信流。
:::

**客户端配置示例（Claude Desktop / Cursor）**：

```json
{
  "mcpServers": {
    "alist": {
      "command": "/path/to/alist",
      "args": ["mcp", "--data", "/path/to/alist/data", "--user", "admin"]
    }
  }
}
```

---

## 2. 身份认证与可吊销 MCP Key

在 Streamable HTTP 模式下，AList 会对**每一次请求**（包括同一会话内的后续请求）重新验证身份，按以下顺序提取凭据：

1. `Authorization` 请求头（支持 `Bearer <token>` 或直接传入 `<token>`）
2. `X-API-Key` 请求头（**仅接受** `al_mp_` 前缀的用户 MCP Key）
3. URL 查询参数 `?token=<token>`（仅用于兼容旧 JWT / 管理员静态令牌；**严禁**在 URL 中传递 `al_mp_` Key，服务端会直接拒绝以防密钥泄露到访问日志）

支持的 4 种凭据类型：

| 凭据类型 | 说明 | 权限范围 |
| --- | --- | --- |
| **用户 MCP Key（推荐）** | 以 `al_mp_` 开头，每个用户可创建多个独立密钥并单独吊销 | 严格遵循账号角色与目录权限位；**即便是管理员签发的 `al_mp_` Key，也不会自动获得管理员绕过特权** |
| **用户 JWT** | 通过 AList 登录获得的令牌（改密或禁用账号后立即失效） | 遵循账号权限；管理员 JWT 拥有管理员绕过特权 |
| **管理员静态令牌** | 后台设置中的全局管理 Token | 拥有管理员绕过特权（不建议直接提供给外部 AI 工具） |
| **无凭据（访客）** | 未携带任何令牌时映射为 `guest` 账号（访客被禁用时拒绝） | 仅在访客被授予相应 MCP 权限位时可用 |

### 管理可吊销 MCP Key（API）

MCP Key 在数据库中仅保存 SHA-256 哈希，明文密钥只在创建接口响应中返回一次（带 `Cache-Control: no-store`）。解析 Key 时不走用户与令牌缓存，因此**吊销 Key、到期、禁用账号或变更角色权限会在下一次请求立即生效**；删除用户时其关联的 MCP Key 也会一并清理。访客账号不可创建 MCP Key。

| 方法 | 个人接口（已登录非访客） | 管理员接口（管理指定用户 `:uid`） | 说明 |
| --- | --- | --- | --- |
| `GET` | `/api/me/mcp-keys` | `/api/admin/user/:uid/mcp-keys` | 获取 MCP Key 元数据列表（`id`、`label`、`created_at`、`expires_at`、`last_used_at`，不返回密钥和哈希） |
| `POST` | `/api/me/mcp-keys` | `/api/admin/user/:uid/mcp-keys` | 创建新的 MCP Key，可选请求体 `{"label": "备注(最多128字符)", "expires_at": "2027-01-01T00:00:00Z"}`（须为未来时间），返回 `{"key": "al_mp_...", "metadata": {...}}` |
| `DELETE` | `/api/me/mcp-keys/:id` | `/api/admin/user/:uid/mcp-keys/:id` | 立即吊销指定 ID 的 MCP Key |

**创建示例**：

```bash
curl -X POST "https://your-alist.example.com/api/me/mcp-keys" \
  -H "Authorization: <你的登录JWT>" \
  -H "Content-Type: application/json" \
  -d '{"label": "Cursor MCP", "expires_at": "2027-01-01T00:00:00Z"}'
```

---

## 3. 权限控制模型

AList 为 MCP 定义了两个专用权限位，并与角色目录作用域（`PermissionScopes`）、基础路径（`BasePath`）及 Meta 规则联动：

- **MCP 访问权限（位 15，`PermMCPAccess`）**：允许调用只读工具（`fs_list`、`fs_get`、`fs_search`、`fs_download_url`）。
  - **父目录安全导航**：如果用户仅在某个子目录（例如 `/docs`）具备 `PermMCPAccess`，列举其父目录 `/` 时，AList 只会返回通往授权子目录的文件夹（`/docs`），不会泄露同级其他未授权文件或目录的名称与数量。
- **MCP 管理权限（位 16，`PermMCPManage`）**：允许调用写操作工具。除 `PermMCPAccess` 和 `PermMCPManage` 外，还必须同时具备目标路径上对应的具体文件权限位：
  - `fs_mkdir`、`fs_upload`：需 `PermWrite`（`fs_upload` 同时校验父目录和目标文件路径）
  - `fs_rename`：需 `PermRename`（同时校验源路径与重命名后的目标路径）
  - `fs_move`：源目录与每个源文件需 `PermMove`，目标目录需 `PermWrite`
  - `fs_copy`：源目录与每个源文件需 `PermCopy`，目标目录需 `PermWrite`
  - `fs_remove`：目录与每个待删除项需 `PermRemove`

::: info 权限与安全边界说明
- 所有路径都会先通过 `user.JoinPath` 约束在用户的 `BasePath` 内。
- 受 Meta 隐藏或密码保护的路径，由于 MCP 调用不会透传 Meta 密码，默认无法被无权用户访问。
- 管理员特权绕过（`adminBypass`）仅在 **STDIO 模式使用管理员账号**、**管理员静态令牌** 或 **管理员 JWT** 时生效；管理员创建的 `al_mp_` Key 仍需在角色中显式授予 MCP 读写与目录权限。
:::

---

## 4. 内置 MCP 工具清单

当前共提供 **10 个**工具，分为只读、管理与上传三类。

### 4.1 只读工具（需 `PermMCPAccess`）

| 工具名 | 功能说明 | 参数 | 返回说明 |
| --- | --- | --- | --- |
| `fs_list` | 列出指定目录下的文件与子目录 | `path` *(必填)*：目录路径<br>`page` *(可选，默认 `1`)*：页码<br>`per_page` *(可选，默认 `30`，最大 `500`)*：每页数量<br>`refresh` *(可选，默认 `false`)*：是否强制刷新存储缓存 | JSON：`{"content": [...], "total", "page", "per_page"}`，每项含 `name`、`size`、`is_dir`、`modified`、`created`、`hash_info` |
| `fs_get` | 获取单个文件或目录的元数据 | `path` *(必填)*：文件或目录路径 | 单个对象元数据 JSON |
| `fs_search` | 在指定目录下按关键词搜索（依赖已开启的搜索索引） | `path` *(必填)*：父目录路径<br>`keywords` *(必填)*：搜索关键词<br>`scope` *(可选，默认 `0`)*：`0` 全部 / `1` 仅目录 / `2` 仅文件<br>`page` *(可选，默认 `1`)* / `per_page` *(可选，默认 `20`)* | JSON：`{"content": [...], "total"}`（自动按权限过滤结果） |
| `fs_download_url` | 获取文件的下载链接 | `path` *(必填)*：文件路径 | JSON：`{"raw_url": "..."}` |

### 4.2 管理工具（需 `PermMCPManage` + 对应文件操作权限）

| 工具名 | 功能说明 | 参数 | 备注 |
| --- | --- | --- | --- |
| `fs_mkdir` | 创建目录 | `path` *(必填)*：完整目录路径 | 需 `PermWrite` |
| `fs_rename` | 重命名文件或目录 | `path` *(必填)*：当前路径<br>`name` *(必填)*：新名称（仅文件名，不能含路径分隔符） | 需 `PermRename` |
| `fs_move` | 移动文件或目录 | `src_dir` *(必填)*：源目录<br>`dst_dir` *(必填)*：目标目录<br>`names` *(必填，字符串数组)*：待移动名称列表 | 不支持跨存储移动，跨存储请改用 `fs_copy` |
| `fs_copy` | 复制文件或目录 | `src_dir` *(必填)*：源目录<br>`dst_dir` *(必填)*：目标目录<br>`names` *(必填，字符串数组)*：待复制名称列表 | 源需 `PermCopy`，目标需 `PermWrite` |
| `fs_remove` | 删除文件或目录 | `dir` *(必填)*：所在目录<br>`names` *(必填，字符串数组)*：待删除名称列表 | 需 `PermRemove` |

### 4.3 上传工具（需 `PermMCPManage` + `PermWrite`）

| 工具名 | 功能说明 | 参数 | 行为说明 |
| --- | --- | --- | --- |
| `fs_upload` | 上传文件到指定路径 | `path` *(必填)*：含文件名的目标路径<br>`content_base64` *(可选)*：Base64 编码的文件内容<br>`local_path` *(可选)*：宿主机本地文件绝对路径 | 见下方安全限制 |

**`fs_upload` 上传模式说明**：

- **远程 HTTP 客户端（含 `al_mp_` Key 与普通用户 JWT）**：必须通过 `content_base64` 传入文件内容；传入 `local_path` 会被拒绝（防止远程客户端读取 AList 宿主机上的任意本地文件）。
- **本机 STDIO 模式或具 `adminBypass` 的管理员**：可使用 `local_path` 直接上传宿主机文件。若 `config.json` 中配置了包含 `://` 的 `site_url`，会通过 `PUT <site_url>/api/fs/put` 上传；否则直接调用内部 `fs.PutDirectly` 写入目标存储。

---

## 5. 常见问题

- **提示 `authentication required`**：检查 HTTP 请求头是否携带了有效的 `Authorization: Bearer <token>` 或 `X-API-Key: al_mp_...`，以及是否误把 `al_mp_` 密钥放到了 URL 的 `?token=` 参数中；如果使用匿名访问，请确认未禁用 `guest` 账号。
- **提示 `MCP access not permitted` / `MCP manage not permitted`**：在管理后台为用户所属角色勾选对应目录的 MCP 访问 / MCP 管理权限位（以及写、改名、移动、复制、删除权限）。注意管理员签发的 `al_mp_` Key 也需要显式配置 MCP 权限位。
- **提示 `can't move between two storages, use copy instead`**：`fs_move` 仅支持同一存储内部移动，跨不同网盘/存储请改用 `fs_copy`。
- **提示 `not supported by storage driver` / `upload not supported by storage`**：目标网盘驱动本身不支持该写操作或上传（例如只读分享类驱动）。
