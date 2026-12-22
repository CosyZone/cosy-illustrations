import type { APIRoute } from "astro";
import { illustrations } from "../data/illustrations";

export const GET: APIRoute = () => {
	const entries = illustrations.map((item) => ({
		u: item.pageUrl,
		t: item.title,
		d: `${item.categoryLabel} · ${item.styleName} · ${item.description}`,
		k: item.searchText,
	}));

	return new Response(JSON.stringify(entries), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
		},
	});
};
