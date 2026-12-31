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

# MCP (Model Context Protocol)

AList includes a built-in **MCP (Model Context Protocol)** server, allowing AI assistants (such as Claude Desktop, Cursor, Windsurf, or any MCP-compatible agent client) to browse, search, manage, and upload files across all storages mounted in AList through a standardized tool interface.

AList supports two MCP transport modes:

- **Streamable HTTP mode**: Runs alongside `alist server` on a dedicated port (default `5248`, endpoint `/mcp`), suitable for remote clients, Docker deployments, or multi-client setups.
- **STDIO mode**: Launched via the `alist mcp` subcommand over standard input/output, suitable for local desktop AI clients connecting directly to an existing AList installation as a subprocess.

---

## 1. Setup & Connection Modes

### 1.1 Streamable HTTP Mode

Open the [Configuration File](../../config/configuration.md#mcp) (`data/config.json`), set `mcp.enable` to `true`, and restart AList:

```json{2}
  "mcp": {
    "enable": true,
    "port": 5248
  }
```

- `enable`: Enables the MCP HTTP server (`false` by default).
- `port`: Listening port (`5248` by default, bound to `scheme.address`; set to `-1` to disable).
- Environment variables are also supported: `ALIST_MCP_ENABLE=true` and `ALIST_MCP_PORT=5248` (or `MCP_ENABLE` and `MCP_PORT` when started with `--no-prefix`).

Once started, AList logs `start MCP server @ 0.0.0.0:5248` and serves Streamable HTTP MCP at:

```text
http://<host>:5248/mcp
```

**Client configuration example (Streamable HTTP)**:

```json
{
  "mcpServers": {
    "alist": {
      "url": "http://127.0.0.1:5248/mcp",
      "headers": {
        "Authorization": "Bearer al_mp_your_mcp_key"
      }
    }
  }
}
```

::: tip
If exposing MCP beyond localhost, place it behind an HTTPS reverse proxy (e.g., Nginx or Caddy) and issue dedicated least-privilege `al_mp_` MCP keys rather than sharing the static admin token.
:::

---

### 1.2 STDIO Mode (`alist mcp`)

Use the `mcp` subcommand for local AI clients (such as Claude Desktop or Cursor):

```bash
alist mcp [--data <data-dir>] [--user <username>]
```

- `--data`: Path to an **existing** AList data directory (absolute path recommended). When omitted, AList reads `data/config.json` next to the `alist` executable.
- `--user`: AList username for MCP operations (`admin` by default; disabled accounts are rejected).

::: warning Notes for STDIO Mode
1. `alist mcp` requires an existing `config.json` and (for SQLite) an existing database file. It will **not** bootstrap a fresh configuration or create a new SQLite database, and it will not overwrite `config.json`.
2. On startup, the working directory switches to the parent of the data directory so relative paths in `config.json` (such as `data/data.db` and `data/temp`) resolve relative to the AList installation instead of the AI client's workspace.
3. When `--debug`, `--dev`, or `--log-std` is enabled, logs are written to `stderr` so they never corrupt the MCP JSON-RPC protocol stream on `stdout`.
:::

**Client configuration example (Claude Desktop / Cursor)**:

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

## 2. Authentication & Revocable MCP Keys

In Streamable HTTP mode, AList authenticates **every request** (including requests within an existing MCP session) and extracts credentials in this order:

1. `Authorization` header (accepts `Bearer <token>` or raw `<token>`)
2. `X-API-Key` header (**only** accepts user MCP keys prefixed with `al_mp_`)
3. `?token=<token>` query parameter (kept for legacy JWT/static token compatibility; `al_mp_` keys in URL query strings are **rejected** to avoid leaking long-lived secrets in logs)

Supported credential types:

| Credential Type | Description | Permission Behavior |
| --- | --- | --- |
| **User MCP Key (Recommended)** | Prefixed with `al_mp_`; independently revocable per client | Strictly enforces role and folder permissions; **even admin-owned `al_mp_` keys do not bypass MCP permission bits** |
| **User JWT** | Standard AList login JWT (invalidated when password changes or user is disabled) | Follows user permissions; admin JWT receives admin bypass |
| **Static Admin Token** | Global admin token from AList settings | Admin bypass (not recommended for external AI clients) |
| **Unauthenticated (Guest)** | Maps to the `guest` user when no token is provided (rejected if guest is disabled) | Allowed only if guest has the required MCP permissions |

### Managing Revocable MCP Keys (API)

Only the SHA-256 digest of each MCP key is stored in the database; the plaintext key is returned once at creation with `Cache-Control: no-store`. Key resolution intentionally bypasses user/token caches so **revocations, expiration, disabled accounts, and role updates take effect on the very next request**. Deleting a user also deletes all of their MCP keys. Guest users cannot own MCP keys.

| Method | Personal Endpoint (authenticated non-guest) | Admin Endpoint (for target user `:uid`) | Description |
| --- | --- | --- | --- |
| `GET` | `/api/me/mcp-keys` | `/api/admin/user/:uid/mcp-keys` | List MCP key metadata (`id`, `label`, `created_at`, `expires_at`, `last_used_at`; hashes and secrets are never returned) |
| `POST` | `/api/me/mcp-keys` | `/api/admin/user/:uid/mcp-keys` | Create an MCP key; optional JSON body `{"label": "max 128 chars", "expires_at": "2027-01-01T00:00:00Z"}` (must be in the future); returns `{"key": "al_mp_...", "metadata": {...}}` |
| `DELETE` | `/api/me/mcp-keys/:id` | `/api/admin/user/:uid/mcp-keys/:id` | Immediately revoke the specified MCP key |

**Example**:

```bash
curl -X POST "https://your-alist.example.com/api/me/mcp-keys" \
  -H "Authorization: <your-login-jwt>" \
  -H "Content-Type: application/json" \
  -d '{"label": "Cursor MCP", "expires_at": "2027-01-01T00:00:00Z"}'
```

---

## 3. Permission Model

AList defines two dedicated MCP permission bits that work together with role folder scopes (`PermissionScopes`), user `BasePath`, and Meta rules:

- **MCP Access (bit 15, `PermMCPAccess`)**: Required for read tools (`fs_list`, `fs_get`, `fs_search`, `fs_download_url`).
  - **Safe ancestor navigation**: If a user only has `PermMCPAccess` on a subfolder (e.g., `/docs`), listing its parent `/` exposes only the folder path leading to `/docs`, hiding sibling names and counts.
- **MCP Manage (bit 16, `PermMCPManage`)**: Required for write tools, **in addition to** `PermMCPAccess` and the operation-specific file permission bit on every target path:
  - `fs_mkdir`, `fs_upload`: requires `PermWrite` (`fs_upload` checks both parent directory and destination path)
  - `fs_rename`: requires `PermRename` (checked on both source and renamed destination path)
  - `fs_move`: requires `PermMove` on source directory/items and `PermWrite` on destination directory
  - `fs_copy`: requires `PermCopy` on source directory/items and `PermWrite` on destination directory
  - `fs_remove`: requires `PermRemove` on directory and each target item

::: info Security Boundaries
- Every path is resolved via `user.JoinPath`, keeping access strictly inside the user's `BasePath`.
- Meta hide and password rules are enforced (MCP does not pass Meta passwords, so Meta-password-protected paths are inaccessible to non-privileged users).
- Admin bypass (`adminBypass`) applies only to **STDIO mode running as an admin**, **static admin token**, or **admin JWT** — never to `al_mp_` MCP keys.
:::

---

## 4. Built-in MCP Tools

AList exposes **10 tools** grouped into read, management, and upload operations.

### 4.1 Read Tools (requires `PermMCPAccess`)

| Tool | Description | Parameters | Response |
| --- | --- | --- | --- |
| `fs_list` | List files and directories at a path | `path` *(required)*: directory path<br>`page` *(optional, default `1`)*: page number<br>`per_page` *(optional, default `30`, max `500`)*: page size<br>`refresh` *(optional, default `false`)*: bypass cache | JSON `{"content": [...], "total", "page", "per_page"}`; each item has `name`, `size`, `is_dir`, `modified`, `created`, `hash_info` |
| `fs_get` | Get metadata for a file or directory | `path` *(required)*: file or directory path | Single object metadata JSON |
| `fs_search` | Search indexed files by keywords | `path` *(required)*: parent directory<br>`keywords` *(required)*: query text<br>`scope` *(optional, default `0`)*: `0`=all, `1`=dirs only, `2`=files only<br>`page` *(optional, default `1`)* / `per_page` *(optional, default `20`)* | JSON `{"content": [...], "total"}` filtered by user permissions |
| `fs_download_url` | Get the download URL of a file | `path` *(required)*: file path | JSON `{"raw_url": "..."}` |

### 4.2 Management Tools (requires `PermMCPManage` + operation bit)

| Tool | Description | Parameters | Notes |
| --- | --- | --- | --- |
| `fs_mkdir` | Create a new directory | `path` *(required)*: full directory path | Requires `PermWrite` |
| `fs_rename` | Rename a file or directory | `path` *(required)*: current path<br>`name` *(required)*: new name only (not a path) | Requires `PermRename` |
| `fs_move` | Move files or directories | `src_dir` *(required)*: source directory<br>`dst_dir` *(required)*: destination directory<br>`names` *(required, string array)*: item names | Same-storage only; use `fs_copy` across different storages |
| `fs_copy` | Copy files or directories | `src_dir` *(required)*: source directory<br>`dst_dir` *(required)*: destination directory<br>`names` *(required, string array)*: item names | Requires `PermCopy` on source and `PermWrite` on destination |
| `fs_remove` | Delete files or directories | `dir` *(required)*: containing directory<br>`names` *(required, string array)*: item names | Requires `PermRemove` |

### 4.3 Upload Tool (requires `PermMCPManage` + `PermWrite`)

| Tool | Description | Parameters | Behavior |
| --- | --- | --- | --- |
| `fs_upload` | Upload a file to AList | `path` *(required)*: destination path including filename<br>`content_base64` *(optional)*: Base64-encoded file content<br>`local_path` *(optional)*: absolute local file path on the host | See security restriction below |

**`fs_upload` modes**:

- **Remote HTTP clients (including `al_mp_` keys and non-admin JWTs)**: Must provide `content_base64`. Supplying `local_path` is blocked so remote callers cannot read arbitrary files from the AList host.
- **Local STDIO mode or privileged `adminBypass` callers**: May upload via `local_path`. When `site_url` in `config.json` contains `://`, AList uploads via `PUT <site_url>/api/fs/put`; otherwise it writes directly through `fs.PutDirectly`.

---

## 5. Troubleshooting

- **`authentication required`**: Ensure the HTTP client sends `Authorization: Bearer <token>` or `X-API-Key: al_mp_...`, and never passes `al_mp_` keys in `?token=`. For unauthenticated requests, check that the `guest` user is enabled.
- **`MCP access not permitted` / `MCP manage not permitted`**: Grant the MCP Access / MCP Manage bits (plus the corresponding file permission bits) on the target folder in role settings. Remember that admin-owned `al_mp_` keys still require explicit MCP permission bits.
- **`can't move between two storages, use copy instead`**: `fs_move` only works within the same storage mount; use `fs_copy` for cross-storage transfers.
- **`not supported by storage driver` / `upload not supported by storage`**: The underlying storage driver does not implement that write/upload operation (for example, read-only share drivers).
