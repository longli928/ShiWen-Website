# 诗文官网 · ShiWen-Website

《诗文》古诗文阅读应用的中文产品官网：现代极简新中式设计，宣纸白、墨色、朱砂红、古铜金。

- 应用仓库：<https://github.com/longli928/ShiWen>（MIT 许可证）
- 技术栈：Next.js 16 App Router + TypeScript + Tailwind CSS 4 + Motion + Lucide
- 无数据库、无后台管理系统；版本与下载信息实时读取 GitHub Releases

## 功能

- 首页 `/`：品牌导航、Hero 首屏、真实应用截图、沉浸式阅读、诗文典籍、AI 赏析、锁屏与桌面小部件、古风海报、下载引导、开源声明、页脚
- 下载页 `/download`：最新正式版的版本号、发布时间、更新说明、APK 文件大小与下载链接（直链 GitHub Release asset）
- 更新日志 `/changelog`：自动读取 GitHub Releases 列表，按时间倒序展示
- 接口 `GET /api/releases`：返回最新正式版的规范化 JSON，服务端缓存 5 分钟

## 应用介绍（以原仓库 README 为准）

《诗文》是一款简洁轻量的古诗文阅读应用，支持 Android 5.0（API 21）及以上。
基于原作者 @devilist01 的《古诗文》（商店版 1.3.2）反编译产物，界面、业务逻辑与网络层完整重写为 Kotlin 工程；重写版包名 `com.ShiWen`。

真实功能：

- 首页：诗文、章句、典籍三类内容，切换顺滑，列表滚动有入场动效
- 阅读：横排、竖排两种版式，字号、字距、行距均可调节；原文与译文、注解、赏析并列对照；左右或上下滑动翻章
- 典籍：诗经、楚辞、论语、四书五经，可从目录直达任意篇目
- 检索：按关键词检索诗文，按朝代、体裁筛选章句，内置汉字词典可查字义与词句
- 收藏：云端收藏、生字收藏、本地收藏三类，登录后多端同步，也支持导出
- 问 AI：译文、注解、赏析与自由问答，选中内容即可追问；AI 服务为自建，模型为 DeepSeek、GLM、Gemini
- 锁屏：时间、日期与诗文组成的锁屏，随系统息屏，点亮即见
- 海报：一键生成古风长图，可换纸纹主题、加印章落款，直接保存到相册
- 小部件：桌面展示每日诗文

数据来源：诗文数据 ChinesePoetry（主站不可用时自动切换自建备用接口）；作者头像 古文岛；每日一句 今日诗词；译文、注解、赏析与 AI 问答 自建 AI 服务；正文与海报字体 霞鹜新致宋；离线词典 应用内置词库。

隐私：阅读、收藏等数据默认保存在本机；登录后收藏同步云端；AI 功能仅上传所问的诗文与问题文本。

声明：本项目为个人学习性质的重写实现，与原版应用的作者及发布方无关；诗文内容版权归原作者与内容提供方所有，仅提供阅读工具，不作商业用途；AI 生成的译文、注解、赏析仅供参考。

## 本地运行

```bash
npm install
npm run dev      # 开发服务，默认 http://localhost:3000
npm run build    # 生产构建
npm start        # 以生产模式运行构建产物
```

> 注意：`dev` / `build` 脚本使用 `--webpack`。原因是本机构建环境中 Turbopack 内置的字体下载无法经过代理访问 `fonts.gstatic.com`（curl / Node fetch 直连正常），导致 `next/font/google` 构建失败；改用 webpack 后字体可正常下载，构建通过。Vercel 上同样使用 `npm run build`，行为一致。详见 `TEST_REPORT.md`。

## 环境变量

复制 `.env.example` 为 `.env.local`（可选，两项都可留空）：

| 变量 | 必填 | 说明 |
| ---- | ---- | ---- |
| `GITHUB_TOKEN` | 否 | GitHub 个人访问令牌（公开仓库读取即可，无需特殊权限）。不填也能工作；填了可提高 GitHub API 限流额度。切勿把 token 提交到仓库。 |
| `NEXT_PUBLIC_SITE_URL` | 否 | 网站对外地址，用于 canonical、Open Graph、sitemap、robots.txt。未设置时默认 `https://shiwen-website.vercel.app`，部署后请改为真实域名。 |

## 目录结构

```text
app/
  layout.tsx            根布局：字体、SEO metadata、JSON-LD、导航与页脚
  page.tsx              首页
  download/page.tsx     下载页（服务端读取最新 Release）
  changelog/page.tsx    更新日志页（服务端读取 Release 列表）
  api/releases/route.ts GET /api/releases
  loading.tsx / error.tsx / not-found.tsx   中文加载态、错误态、404
  robots.ts / sitemap.ts
  globals.css           Tailwind 4 主题：宣纸白 / 墨色 / 朱砂红 / 古铜金
  favicon.ico / icon.png  由原仓库应用图标生成
components/
  SiteHeader.tsx / SiteFooter.tsx
  PhoneShot.tsx         真实截图的手机框展示
  SectionHeading.tsx / Reveal.tsx（Motion 淡入）
  GithubIcon.tsx        GitHub 图标（新版 lucide-react 已移除品牌图标）
  ui/button.tsx         shadcn/ui 风格按钮
lib/
  github.ts             GitHub Releases 封装：规范化、5 分钟内存缓存、异常分类
  format.ts             文件大小 / 中文日期格式化
  utils.ts              cn() 样式合并
public/
  app-icon.png          应用图标（原仓库真实素材）
  favicon.ico           由应用图标生成
  screenshots/          9 张真实应用截图（原仓库 screenshots/）
```

## API：GET /api/releases

成功（200）：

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

异常（均返回 JSON，不返回空白 500 页）：

| 情况 | HTTP 状态 | `error.code` |
| ---- | -------- | ------------ |
| 无 Release（GitHub 404） | 404 | `NO_RELEASE` |
| 有 Release 但无 APK | 404 | `NO_APK` |
| 网络 / 上游错误 | 502 | `UPSTREAM_ERROR` |

缓存：服务端内存缓存 5 分钟；响应头 `Cache-Control: public, s-maxage=300, stale-while-revalidate=60`。`assets` 只保留 `.apk` 结尾的文件，支持多个 APK，非 APK 文件会被排除。

## SEO 与优化

- 中文 metadata（标题 / 描述 / 关键词）、Open Graph、Twitter 卡片、canonical
- JSON-LD `SoftwareApplication`（操作系统 Android、免费、软件版本以最新 Release 为准，静态处标注当前 v1.1.3）
- `robots.txt`、`sitemap.xml`（包含 `/`、`/download`、`/changelog`）
- 图片使用 `next/image` 优化（AVIF / WebP），全部写 `alt`
- 字体：`next/font/google` 的 Noto Serif SC（标题）与 Noto Sans SC（正文），`display=swap`，中文回退系统 serif / sans
- 每个页面均有中文加载态与错误态

## 部署

见 [DEPLOY.md](./DEPLOY.md)（Vercel 部署说明）。

## 测试

见 [TEST_REPORT.md](./TEST_REPORT.md)（构建、路由、异常场景的实测结果）。
