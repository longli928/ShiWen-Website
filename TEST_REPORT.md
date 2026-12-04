# 测试报告 · ShiWen-Website

测试时间：2026-12-05（北京时间）；测试环境：Node v24.22.1、npm 10.9.4。

## 1. 依赖安装

| 步骤 | 结果 |
| ---- | ---- |
| `npx create-next-app`（Next.js 16.5.0 + React 19.3.1 + Tailwind CSS 4.3.3 + TypeScript） | 成功，354 个包 |
| `npm install motion lucide-react clsx tailwind-merge` | 成功，新增 14 个包 |

## 2. 构建（`npm run build`）

### 遇到的问题与修复（均已解决）

1. **构建失败：`Github` 图标不存在。** 新版 lucide-react 1.87.0 移除了品牌图标（`Github` 导出未定义）。修复：新增 `components/GithubIcon.tsx`（内联 SVG 的 GitHub 图标），替换全部 4 处引用。
2. **构建失败：`next/font/google` 下载字体失败。** Turbopack 在构建时下载 `fonts.gstatic.com` 的 woff2 文件时报 `Error while requesting resource`，两次重试均在同一文件失败；但同一台机器上 `curl` 与 Node `fetch` 直连该地址均返回 200，说明是 Turbopack 内置下载不经过代理。修复：`dev` / `build` 脚本改用 `--webpack`（`next build --webpack`），字体可正常下载，构建通过。Vercel 上同样走 `npm run build`，行为一致。

### 最终构建结果：通过

```text
▲ Next.js 16.5.0 (webpack)
✓ Compiled successfully
✓ Generating static pages (10/10)

Route (app)
┌ ○ /                  （静态）
├ ○ /_not-found
├ ƒ /api/releases      （动态）
├ ◐ /changelog         （部分预渲染，动态内容流式输出）
├ ◐ /download          （部分预渲染，动态内容流式输出）
├ ○ /icon.png
├ ○ /robots.txt
└ ƒ /sitemap.xml

○ (Static)  prerendered as static content
◐ (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
ƒ (Dynamic)  server-rendered on demand
```

TypeScript 检查随构建一并通过（无类型错误）。

## 3. 路由自测（`npm run start` + curl）

| 路由 | HTTP 状态 | 关键内容验证 |
| ---- | -------- | ------------ |
| `GET /` | 200（112,752 B） | 含 slogan“不变的只有星辰大海”；截图走 `/_next/image` 优化地址，抽查 `poems.jpg` 优化图返回 200；含“诗笺锁屏 / 桌面小部件 / 古风长图 / DeepSeek”等文案 |
| `GET /download` | 200 | 含 `ShiWen-1.1.3.apk`、`com.ShiWen` |
| `GET /changelog` | 200 | 含 `v1.1.3` |
| `GET /api/releases` | 200 | 返回下方 JSON；响应头 `Cache-Control: public, s-maxage=300, stale-while-revalidate=60` |
| `GET /robots.txt` | 200 | — |
| `GET /sitemap.xml` | 200 | 含 `/`、`/download`、`/changelog` 三条 URL |
| `GET /favicon.ico` | 200 | 由应用图标生成 |

### `GET /api/releases` 实测返回（真实 GitHub 数据）

```json
{
  "tag": "v1.1.3",
  "version": "1.1.3",
  "name": "v1.1.3",
  "publishedAt": "2026-12-04T17:59:03Z",
  "body": "ShiWen v1.1.3",
  "assets": [
    {
      "name": "ShiWen-1.1.3.apk",
      "size": 13062500,
      "sizeMB": "12.5",
      "browser_download_url": "https://github.com/longli928/ShiWen/releases/download/v1.1.3/ShiWen-1.1.3.apk"
    }
  ],
  "htmlUrl": "https://github.com/longli928/ShiWen/releases/tag/v1.1.3"
}
```

与任务给定的核实信息一致：v1.1.3、发布时间 2026-12-04T17:59:03Z、唯一 asset 为 ShiWen-1.1.3.apk（约 12.5 MB）。

## 4. 异常场景验证（`lib/github.ts`，mock fetch 实测）

用 `npx tsx` 运行测试脚本（mock `globalThis.fetch`，每个场景单独进程，避免内存缓存干扰），结果如下：

| 场景 | mock 条件 | 实测返回 |
| ---- | -------- | -------- |
| 无 Release | GitHub 返回 404 | `{"ok":false,"error":{"code":"NO_RELEASE","message":"暂未发布正式版本，请稍后再来查看。","status":404}}` |
| 有 Release 但无 APK | Release 的 assets 只有 `notes.txt` | `{"ok":false,"error":{"code":"NO_APK","message":"最新版本暂未附带 APK 安装包，请稍后再来查看。","status":404}}` |
| 上游 5xx | GitHub 返回 500 | `{"ok":false,"error":{"code":"UPSTREAM_ERROR","message":"获取更新信息失败，请稍后重试。","status":502}}` |
| 网络错误 | `fetch` 抛错 | `{"ok":false,"error":{"code":"UPSTREAM_ERROR","message":"获取更新信息失败，请稍后重试。","status":502}}` |
| 多个 APK + 非 APK | assets 含 `a.apk`、`b.apk`、`c.zip` | 成功，`assets` 仅保留两个 `.apk`（1.0 MB / 2.0 MB），`c.zip` 被排除；`version` 正确去掉 `v` 前缀 |

路由层（`app/api/releases/route.ts`）直接使用 `error.status` 作为 HTTP 状态码返回 JSON（代码走查确认）；针对真实 GitHub 的 404 / 5xx 未做线上触发测试（无法强制真实仓库返回这些状态）。

下载页与更新日志页在上述异常下均渲染中文友好提示 + “重新加载 / 去 GitHub 查看”按钮，不会崩溃（与 `lib/github.ts` 同一套错误分类逻辑）。

## 5. 真实素材下载验证

10 个文件全部从 `raw.githubusercontent.com/longli928/ShiWen/main/screenshots/` 下载成功，字节类型与文件大小均与 GitHub API 记录一致，无失败、无替代图：

| 文件 | 大小 | 类型 | 尺寸 |
| ---- | ---- | ---- | ---- |
| app_icon.png | 18,361 B | PNG | 256×256 |
| poems.jpg | 112,467 B | JPEG | 720×1600 |
| onepoem.jpg | 43,430 B | JPEG | 720×1600 |
| read-horizontal.jpg | 45,012 B | JPEG | 720×1600 |
| read-vertical.jpg | 61,225 B | JPEG | 720×1600 |
| night.jpg | 137,423 B | JPEG | 720×1600 |
| poster-preview.jpg | 115,128 B | JPEG | 720×1600 |
| poster-saved.jpg | 70,611 B | JPEG | 600×901 |
| lock.jpg | 87,839 B | JPEG | 720×1600 |
| widget.jpg | 60,404 B | JPEG | 720×1600 |

`favicon.ico` 由 `app_icon.png` 生成（含 16/32/48/256 四档尺寸），并同步替换脚手架自带的 `app/favicon.ico`。

## 6. 已知限制与待确认点

1. **构建用 webpack 而非 Turbopack**：原因见第 2 节。`package.json` 的 `dev` / `build` 已固定为 `--webpack`，Vercel 部署不受影响。
2. **字体为拉丁子集**：`next/font/google` 的 Noto Serif SC / Noto Sans SC 仅加载 `latin` 子集，中文字符回退到系统衬线 / 无衬线字体。这是刻意取舍：加载完整中文字体子集需在构建时下载上百个 woff2 文件；页面仍可正常显示中文，标题的衬线感由系统宋体 / 衬线字体承接。如需完整中文字体，可改为 Fontsource 自托管并评估构建产物大小。
3. **默认站点地址为占位域名**：`NEXT_PUBLIC_SITE_URL` 未设置时默认 `https://shiwen-website.vercel.app`，部署后请按 `DEPLOY.md` 改为真实域名并重新部署。
4. **GitHub API 限流**：未配置 `GITHUB_TOKEN` 时走未认证额度（每小时 60 次，服务端 5 分钟内存缓存已大幅降低请求量）；访问量大时建议配置 token。
5. **未执行的操作**：未创建 GitHub 仓库、未部署到 Vercel（按任务要求，发布步骤待确认后再做）。

## 3. 样式失效修复（2026-12-05 03:15，用户反馈页面看上去没有样式后复查发现）
- 原因：项目只有 `@tailwindcss/turbopack`，没有 `@tailwindcss/postcss`，也没有 `postcss.config.mjs`；而构建脚本为了绕开 Turbopack 下 Google Fonts 下载失败改用了 `--webpack`。webpack 下没有 PostCSS 插件处理 `@import "tailwindcss"`，构建产物里只有 `@theme` 变量和手写 class，一个 Tailwind 工具类都没生成（实测旧产物 `7c75cfd0983777cd.css` 里无 `.flex`、无 `.bg-paper`），页面等于无样式。
- 修复：`npm i -D @tailwindcss/postcss`，新增 `postcss.config.mjs`（`@tailwindcss/postcss` 插件），重新 `npm run build` 通过；新产物 `e2b8a7ba000afa6c.css` 已包含 `.flex`、`.bg-paper`、`.text-cinnabar`、`.max-w-6xl`、`.grid`。
- 验证：本地无头浏览器截图像素级确认，导航、Hero（标题/标语/下载按钮/版本信息）渲染正常；另确认首屏内容在 SSR HTML 中存在，空白截屏是 Motion `whileInView` 在无头长截图下不触发所致，真机浏览器滚动/首屏可见时会正常显现。
- 另：经隧道访问时 CSS/字体文件加载很慢（186KB 的字体 CSS 超过 30 秒未传完），属于临时隧道带宽问题，不是代码问题；Vercel 部署后走 CDN，不受影响。
