import type { APIRoute } from "astro";
import {
	ATTRIBUTION,
	CATEGORIES,
	LICENSE_NAME,
	LICENSE_URL,
	REPO_URL,
	SITE_NAME,
	STYLES,
	categoryCounts,
	illustrations,
	libraryStats,
	styleCounts,
} from "../data/illustrations";

const SITE_URL = "https://illustrations.coffic.cn";

export const GET: APIRoute = () => {
	const lines: string[] = [
		`# ${SITE_NAME}`,
		"",
		`> 与 Cosy UI 配套的免费可商用插画库，共 ${libraryStats.total} 张原创插画与网页背景，${libraryStats.styles} 种风格，透明 PNG 与 WebP 即下即用。`,
		"",
		`- 站点：${SITE_URL}/`,
		`- 许可：${LICENSE_NAME}（个人与商业项目均可免费使用，需保留署名并附许可链接）`,
		`- 署名：${ATTRIBUTION}`,
		`- 署名模板：“作品名” by ${ATTRIBUTION}, licensed under ${LICENSE_NAME}. ${LICENSE_URL}`,
		`- 仓库：${REPO_URL}`,
		`- 图库：${libraryStats.total} 张（${libraryStats.png} 张 PNG、${libraryStats.webp} 张 WebP），${libraryStats.categories} 个分类、${libraryStats.styles} 种风格，其中 ${libraryStats.background} 张网页背景`,
		"",
		"## 主要页面",
		"",
		`- [图库首页](${SITE_URL}/)：浏览全部插画，支持按分类与格式筛选，以及大图预览和原图下载。`,
		`- [使用许可](${SITE_URL}/license/)：${LICENSE_NAME} 许可说明与可复制的署名模板。`,
		"",
		"## 使用方式",
		"",
		"- 每张插画都有独立详情页，地址为 `/illustrations/{slug}/`，包含预览图、标题、描述、标签、格式与尺寸信息。",
		"- 详情页提供高清原图下载与署名复制；直接访问详情页即可获取对应资源。",
		"- 首页支持查询参数筛选：`/?category={分类 id}&style={风格 id}&format=PNG` 或 `format=WebP`。",
		"- 同一场景若存在多种风格，详情页会提供风格切换；风格 id 见下方“风格”一节。",
		"- 搜索索引：`/search-index.json`。",
		"",
		"## 风格",
		"",
		...STYLES.map(
			(style) =>
				`- [${style.name}](${SITE_URL}/?style=${style.id})（${styleCounts[style.id]} 张，${style.nameEn}）：${style.description}`,
		),
		"",
		"## 分类",
		"",
		...CATEGORIES.map(
			(category) =>
				`- [${category.label}](${SITE_URL}/?category=${category.id})（${categoryCounts[category.id]} 张，${category.labelEn}）：${category.description}`,
		),
		"",
		"## 插画",
	];

	for (const category of CATEGORIES) {
		const items = illustrations.filter((item) => item.category === category.id);
		if (items.length === 0) continue;
		lines.push("", `### ${category.label}（${items.length}）`, "");
		for (const item of items) {
			lines.push(
				`- [${item.title}](${SITE_URL}${item.pageUrl})：${item.description}（${item.styleName}，${item.formatLabel}，${item.width}×${item.height}）`,
			);
		}
	}

	lines.push("");

	return new Response(lines.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
};
