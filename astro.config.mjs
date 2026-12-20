import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://illustrations.coffic.cn",
	output: "static",
	devToolbar: { enabled: false },
	integrations: [sitemap()],
});
