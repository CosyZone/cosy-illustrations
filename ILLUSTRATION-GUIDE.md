# Cosy Illustrations Contribution Guide

This guide defines the visual direction and contribution rules for artwork in this package. The goal is a coherent library of illustrations that sits naturally inside Cosy and Coffic product pages.

## Styles

- `warm-painterly`（暖光厚涂 / Warm Painterly）：默认风格，以 `incident-log-illustration.png` 与 `-v4` 系列为参考，采用下文「Style reference」描述的画风。
- `clean-flat`（清透扁平 / Clean Flat）：第二套风格，使用纯色块与简化几何造型、留白充足、少量无描边细节；配色沿用深蓝、暖奶油、灰绿与原木色，不要厚涂笔触、渐变、复杂阴影或 Q 版比例。样图见 `src/assets/illustrations/clean-flat/kuzee-notes-v1.png`。
- `line-wash`（轻线淡彩 / Line & Wash）：第三套风格。使用深蓝灰（`#26374D` 附近，不用纯黑）均匀细描边，外轮廓必须闭合清晰；平涂底色加薄水彩晕染与轻微纸纹，阴影只用同色系淡水彩色块，不要厚涂笔触、柔和 3D 渐变高光或塑料玩具质感。配色沿用深蓝、暖奶油、灰绿与原木色，可用少量赭石/黄铜色点缀；人物保持自然成人比例、东亚面孔与克制写实的五官（避免大眼动漫感），手部与握持结构必须准确。全套 391 个场景均已覆盖，初期 4 张定稿样图位于 `src/assets/illustrations/line-wash/`（`analytics-v4.png`、`kuzee-notes-v1.png`、`morning-coffee-v1.png`、`empty-folder-v4.png`）。
- `toon-3d`（萌趣立体 / Toon 3D）：第四套风格，3D CG 动画电影质感。圆润讨喜的造型、次表面散射暖调皮肤、通透大眼与高光点、分缕体积感发型与柔和影棚光影，材质细腻（针织、原木、哑光金属、釉面陶瓷）；人物保持自然成人比例（约 5.5 头身，不要 Q 版幼儿比例）、东亚面孔与准确的手部握持，纯物件场景不放人物或五官贴图。配色以深蓝、暖奶油、原木为主，辅以芥末黄、珊瑚/陶土色点缀。全套 215 个场景均已覆盖（181 个非地域场景 + 34 个地域与省份场景）：非地域 181 个场景中 165 张为绿幕抠图透明 PNG（避免亮绿/青绿色道具，剔除后做边缘去溢色），16 张为整幅 WebP（13 张 `*-hero-background-v1.webp` / `home-knowledge-hero.webp` 全幅场景背景，以及 3 张 `kaoyan-entry-*-v1.webp` 奶油底入口卡片，均不做抠图）；34 个地域与省份场景均为绿幕抠图透明 PNG。176 个新增主题场景（节气与节日、文化与非遗、美食、世界名胜、中国城市、中国大学与学习/考试/状态/工作补充场景）暂不含 `toon-3d` 版本。初期 4 张定稿样图为 `analytics-v4.png`、`kuzee-notes-v1.png`、`morning-coffee-v1.png`、`empty-folder-v4.png`。

默认场景登记在 `src/data/illustrations.ts` 的 `META`；非默认风格把同名文件（`<sceneId>.png` 或 `<sceneId>.webp`）放入 `src/assets/illustrations/<styleId>/` 即由数据层自动配对，缺该风格的场景会跳过，不要求一次补齐全部场景。需要为某个非默认风格版本保留独立文案时，在 `CUSTOM_STYLE_VARIANTS` 中按 `style` + `scene` 登记（`scene` 为默认场景 slug）；若文件名与默认场景不同，同样在 `CUSTOM_STYLE_VARIANTS` 中指定 `file` 和 `scene`。详情页只对已覆盖两种及以上风格的场景显示切换器。

## Style reference

Use the six illustrations retained from the package’s first commit as the original reference set. The primary reference is `incident-log-illustration.png`, selected by the project owner as the clearest example of the desired character style. The `-v4` images are the selected current artwork for their subjects and should guide new additions alongside that original reference set.

Match the reference's polished, painterly editorial rendering: softly modeled forms, warm natural skin shading, detailed hair, tactile clothing and objects, restrained highlights, and clean readable silhouettes. Keep human faces and anatomy natural and mature. Characters may differ between scenes; their proportions, facial treatment, lighting, material detail, and overall level of stylization should still feel like one family. Avoid chibi proportions, oversized eyes, flat vector fills, heavy cartoon outlines, or glossy toy-like surfaces.

For people, default to contemporary Chinese or East Asian appearance unless the subject or product context calls for another background. Represent this naturally through facial proportions, eyes, hair, and complexion; avoid both Western-coded features that break the set's visual identity and exaggerated ethnic stereotypes. Keep the same restrained, painterly face treatment across women, men, and children.

The established palette favors deep and mid blues, warm cream, natural wood, and muted greens or teals. Use colors that support each subject instead of forcing every color into every image.

## Composition and subject

- Let the illustration's subject determine its objects and setting. A technology illustration may use a laptop or a simple diagram; a learning scene may use a book. Keep supporting props sparse and easy to read.
- Do not add plants as a standard decoration. Include them only when they make sense for the particular scene.
- Keep important people, objects, and gestures legible at the size where a website or app will display the image. Prefer a compact composition with natural spacing.
- Show believable poses and hands. Check the number of arms and hands, finger placement, object contact, and how held items sit in the hands.
- Do not add decorative text, logos, watermarks, or detailed interface copy. Any interface or diagram should be simple and secondary to the subject.
- Object-only illustrations belong to this collection too. They must contain no people and use the same palette, lighting, and rendering as the character artwork.

## Background and edges

- Deliver artwork as a PNG with a genuine transparent background unless a consuming surface specifically requires an opaque image.
- Web-only full-bleed backgrounds are the one exception to the PNG rule: they ship as WebP, because they are opaque by design and a PNG copy would add tens of megabytes to every Swift bundle. Name them `*-hero-background-vN.webp` or `*-hero.webp`.
- Do not place the scene on a colored or white rectangular canvas. Do not add a card, frame, border, full-image outline, vignette, background gradient, glow, or a blanket fade around the artwork.
- Preserve the scene's natural silhouette. Use alpha only for normal antialiasing and local translucency that belongs to an object; do not deliberately feather the entire perimeter.
- Keep contact shadows close to the objects that cast them. Avoid ambient color fields that appear as a background when composited on a page.
- Review the PNG composited on the intended page color. A transparent file can still contain a visible matte, halo, or unwanted background tint. Check on warm paper (`#f7f3ea`) as well as a dark background; white-backed cutouts can hide paper holes or white fringes on cream pages.
- When the image generator cannot emit native alpha, generate on a flat, uniform digital chroma green (`#00FF00` or `#00FF88`) with no background paper texture, gradient, or cast shadow, and keep bright green out of the subject (use muted sage for green props). Cut out with adaptive color-distance keying that also removes enclosed background pockets (hair gaps, handle loops, arm gaps), then de-spill edge pixels before saving RGBA PNG (`node scripts/line-wash-tools.mjs cutout <raw.png> <out.png>`). Avoid watercolor-bleed edges without a pen outline on large props such as desks. After adding files, run `node scripts/line-wash-tools.mjs sync-info` to regenerate `src/data/asset-info.json`.

## File naming and revisions

- Keep each approved asset in `src/assets/illustrations/<styleId>/` (e.g. `warm-painterly/`, `clean-flat/`).
- Never overwrite a published or previously approved image. Add a version suffix to create a sibling variant, for example `analytics-v4.png`. Keep the six first-commit reference images and the selected current `-v4` artwork; do not add superseded intermediate variants to the published collection.
- Match the aspect ratio and framing needed by the consuming surface. Landscape artwork is common in this package, but use a square composition when the actual placement calls for one.
- Keep review-only generations outside the repository. Copy only assets approved by the project owner into the package.

## Contribution review

Before adding an asset:

1. Check the package's original reference art and the current use of the target asset; use `incident-log-illustration.png` for character and rendering consistency.
2. Confirm the scene matches the asset's purpose and that no generic decoration was added without reason.
3. Inspect transparency, natural edges, anatomy, hands, object contact, and visual balance at both full size and intended display size.
4. Composite the transparent PNG on the intended page background and look for a rectangle, border, matte, halo, or perimeter fade.
5. Keep the reference files intact, use a new versioned filename, and verify that the new asset may be redistributed under the terms documented in [ASSET-LICENSES.md](ASSET-LICENSES.md). Only the selected current artwork and the original reference set belong in the published collection.

## Rights and provenance

Only add artwork whose source and redistribution rights are clear for this public package. Follow [ASSET-LICENSES.md](ASSET-LICENSES.md) for attribution and license information. Keep provenance records for generated or externally sourced artwork with the package's asset-license documentation.

**Watermarks:** never add an AI-generated watermark (such as the bottom-right “AI生成” mark) or any other text/logo watermark. Remove watermarks and clean the image before the asset enters the repository, and review the final file on the intended page background.
