# Vercel 部署说明

## 准备

1. 把 `ShiWen-Website` 目录推送到 GitHub（新建仓库，例如 `longli928/ShiWen-Website`，与应用仓库分开）。
2. 确认本地 `npm run build` 已通过（见 `TEST_REPORT.md`）。

## 从 GitHub 导入

1. 打开 [Vercel](https://vercel.com/new)，选择 **Import Git Repository**，选中 `ShiWen-Website` 仓库。
2. **Framework Preset** 保持 **Next.js**（Vercel 会自动识别）。
3. **Build Command** 保持默认 `npm run build`（项目内已是 `next build --webpack`，无需改动）。
4. **Output Directory** 保持默认（Next.js 不需要填）。
5. **Install Command** 保持默认 `npm install`。
6. 点 **Deploy**，首次部署约 1–2 分钟。

## 环境变量（可选）

在 Vercel 项目 **Settings → Environment Variables** 中添加（两项都可留空）：

| 变量 | 值 | 说明 |
| ---- | -- | ---- |
| `GITHUB_TOKEN` | GitHub 个人访问令牌 | 提高 GitHub API 限流额度；不填也能工作。只在 Vercel 后台填写，不要写进代码或提交到仓库。 |
| `NEXT_PUBLIC_SITE_URL` | 网站正式域名，如 `https://shi-wen.example.com` | 用于 canonical、Open Graph、sitemap、robots.txt。不填时默认 `https://shiwen-website.vercel.app`。 |

添加或修改环境变量后，需要重新部署（Redeploy）才生效。

## 域名

- Vercel 会自动分配一个 `*.vercel.app` 域名。
- 如需自定义域名，在 **Settings → Domains** 中添加，按提示配置 DNS。
- 域名确定后，把 `NEXT_PUBLIC_SITE_URL` 改为正式域名并重新部署。

## 自动构建

- 每次向 GitHub 仓库 `push` 都会触发 Vercel 自动构建与部署；Pull Request 会生成预览部署。
- 不需要额外配置 GitHub Actions：Vercel 自带构建，仓库里也不需要放 workflow 文件。
- 构建失败时先在本地复现：`npm install && npm run build`，修好后再 push。

## 上线后检查清单

- [ ] 首页 `/` 正常显示，截图与 slogan 完整
- [ ] `/download` 显示最新版本号与 APK 下载链接，点击能下载
- [ ] `/changelog` 列出版本记录
- [ ] `/api/releases` 返回 200 与最新 Release 的 JSON
- [ ] `/robots.txt`、`/sitemap.xml` 可访问
- [ ] `NEXT_PUBLIC_SITE_URL` 已改为正式域名（如有）
