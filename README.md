# Cosy Illustrations

与 [Cosy UI](https://github.com/CosyZone/cosy-ui) 配套的插画资源站：浏览 1388 张原创插画与网页背景，391 个场景覆盖暖光厚涂、清透扁平、轻线淡彩与萌趣立体四种风格（其中 215 个场景提供全部四种风格，176 个新增主题场景提供前三种风格），支持按分类、风格与格式筛选，大图预览、搜索，并可直接下载高清原图。

站点为 Astro 静态站，采用中文界面与暖色纸张视觉，支持桌面与移动端。

## 功能

- **图库**：1388 张插画与网页背景，按 27 个分类整理；391 个场景含暖光厚涂、清透扁平、轻线淡彩三种风格，其中 215 个场景另含萌趣立体（toon-3d）风格
- **搜索与筛选**：左侧分类栏、风格开关与格式开关实时筛选图库，支持 URL 查询参数（`?category=learning&style=toon-3d&format=PNG`）；页头右上角搜索弹层支持 `⌘K` / `Ctrl+K` 打开，按标题、主题、标签或文件名查找并直达详情页
- **多风格场景切换**：每个场景均可在详情页切换已上线的风格（暖光厚涂 / 清透扁平 / 轻线淡彩 / 萌趣立体；176 个新增主题场景为前三种）
- **快速预览**：点击卡片打开预览弹层，支持键盘左右切换、复制署名、下载原图（可带修饰键点击进入详情页）
- **详情页**：每张插画独立静态页面，包含元数据、下载、署名复制与同类推荐
- **使用许可页**：CC BY 4.0 说明与可复制的署名模板
- **响应式与无障碍**：分类栏在移动端横向滚动，支持 reduced motion

## 本地开发

需要 Node.js 22+ 与 pnpm。

```bash
pnpm install
pnpm dev        # http://127.0.0.1:4321
```

其他命令：

```bash
pnpm check      # Astro / TypeScript 类型检查
pnpm build      # 构建静态站点到 dist/
pnpm preview    # 本地预览构建产物
```

## 部署到 Cloudflare Workers

站点是纯静态文件，通过 Cloudflare Workers Static Assets 托管，配置文件见 `wrangler.jsonc`，自定义域名为 `illustrations.coffic.cn`。推送到 `main` 后，`.github/workflows/deploy-cloudflare.yml` 会先检查、构建，再通过 `wrangler-action` 自动部署；仓库 Actions secrets 需配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`。

本地手动部署：

```bash
pnpm build
pnpm dlx wrangler deploy
```

如果改用 Cloudflare Pages 的 Git 集成，构建配置为：

| 配置项 | 值 |
| --- | --- |
| Framework preset | Astro |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Node.js version | `22`（已在 `.nvmrc` 指定） |

## 目录结构

```
src/
  assets/illustrations/
    warm-painterly/       暖光厚涂风格原始插画（Astro 图像管线处理）
    clean-flat/           清透扁平风格原始插画
    line-wash/            轻线淡彩风格原始插画
    toon-3d/              萌趣立体风格原始插画（3D CG 动画质感）
  components/             SiteHeader、SearchDialog、SiteFooter、IllustrationCard
  data/
    illustrations.ts      插画元数据、分类、slug 与站内数据
    asset-info.json       图片尺寸与文件大小（自动生成）
  layouts/BaseLayout.astro
  pages/
    index.astro           图库首页（左侧分类、格式筛选、快速预览）
    illustrations/[slug].astro  插画详情页
    license.astro         使用许可
    404.astro             404 页面
    search-index.json.ts  搜索弹层索引（构建时生成）
    llms.txt.ts           AI 助手用的站点与插画索引（构建时生成 /llms.txt）
  scripts/                页头滚动与剪贴板复制
  styles/global.css       设计系统
```

新增或替换插画时：把文件放入 `src/assets/illustrations/<风格 id>/`，默认风格（`warm-painterly`）的条目补进 `src/data/illustrations.ts` 的 `META`。非默认风格使用 `<sceneId>.png` 或 `<sceneId>.webp` 同名文件放入对应风格目录，数据层会自动配对（缺某风格文件时跳过），详情页对已覆盖多种风格的场景显示切换器；需要独立文案或文件名不同时补进 `CUSTOM_STYLE_VARIANTS`（按 `style` + `scene` 匹配）。同步更新 `src/data/asset-info.json`（可运行 `node scripts/line-wash-tools.mjs sync-info` 重新生成全部索引，记录宽高、字节数与是否透明），构建时会校验元数据、索引与实际资源一致。轻线淡彩与萌趣立体的全幅 WebP 转换与审片拼图可使用 `scripts/line-wash-tools.mjs`（子命令 `cutout`、`fullbleed`、`sheet`）；萌趣立体的绿幕抠图采用广色域绿幕泛洪与边缘去溢色流程，避免 3D 柔光渐变留下绿边。

## 素材许可

- **插画**：CC BY 4.0，个人与商业项目均可免费使用，需保留署名 “CofficLab, Cosy Illustrations” 并附上许可链接。详见 [ASSET-LICENSES.md](ASSET-LICENSES.md) 与站内 `/license/` 页面。
- **源代码**：MIT，见 [LICENSE](LICENSE)。
- **仓库**：[CosyZone/cosy-illustrations](https://github.com/CosyZone/cosy-illustrations)
