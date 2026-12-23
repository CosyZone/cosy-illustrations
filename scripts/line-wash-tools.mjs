import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ASSETS_DIR = path.join(ROOT, "src/assets/illustrations");

const clampByte = (v) => (v < 0 ? 0 : v > 255 ? 255 : Math.round(v));

function median(values) {
	const sorted = [...values].sort((a, b) => a - b);
	return sorted[Math.floor(sorted.length / 2)];
}

async function cutout(inputPath, outputPath) {
	const { data, info } = await sharp(inputPath)
		.removeAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true });
	const w = info.width;
	const h = info.height;
	const n = w * h;

	const cornerPixels = [];
	for (const [ox, oy] of [
		[4, 4],
		[w - 16, 4],
		[4, h - 16],
		[w - 16, h - 16],
	]) {
		for (let dy = 0; dy < 12; dy += 2) {
			for (let dx = 0; dx < 12; dx += 2) {
				const i = ((oy + dy) * w + (ox + dx)) * 3;
				cornerPixels.push([data[i], data[i + 1], data[i + 2]]);
			}
		}
	}
	const bg = [0, 1, 2].map((c) =>
		median(cornerPixels.map((p) => p[c])),
	);
	const bgEx = Math.max(20, bg[1] - Math.max(bg[0], bg[2]));
	const candThreshold = Math.floor(bgEx * 0.5);

	const ex = new Uint8Array(n);
	const cand = new Uint8Array(n);
	for (let i = 0; i < n; i++) {
		const r = data[i * 3];
		const g = data[i * 3 + 1];
		const b = data[i * 3 + 2];
		const e = g - (r > b ? r : b);
		ex[i] = e > 0 ? e : 0;
		cand[i] = ex[i] >= candThreshold ? 1 : 0;
	}

	const visited = new Uint8Array(n);
	const bgmask = new Uint8Array(n);
	const queue = new Int32Array(n);
	let tail = 0;
	for (let start = 0; start < n; start++) {
		if (!cand[start] || visited[start]) continue;
		const cStart = tail;
		queue[tail++] = start;
		visited[start] = 1;
		let touch = false;
		let sumEx = 0;
		for (let qi = cStart; qi < tail; qi++) {
			const i = queue[qi];
			const x = i % w;
			const y = (i - x) / w;
			sumEx += ex[i];
			if (x === 0 || y === 0 || x === w - 1 || y === h - 1) touch = true;
			if (x > 0 && cand[i - 1] && !visited[i - 1]) {
				visited[i - 1] = 1;
				queue[tail++] = i - 1;
			}
			if (x < w - 1 && cand[i + 1] && !visited[i + 1]) {
				visited[i + 1] = 1;
				queue[tail++] = i + 1;
			}
			if (y > 0 && cand[i - w] && !visited[i - w]) {
				visited[i - w] = 1;
				queue[tail++] = i - w;
			}
			if (y < h - 1 && cand[i + w] && !visited[i + w]) {
				visited[i + w] = 1;
				queue[tail++] = i + w;
			}
		}
		const count = tail - cStart;
		if (touch || (count >= 3 && sumEx / count > bgEx * 0.65)) {
			for (let qi = cStart; qi < tail; qi++) bgmask[queue[qi]] = 1;
		}
	}

	const radius = 5;
	const tmp = new Uint8Array(n);
	const dil = new Uint8Array(n);
	for (let y = 0; y < h; y++) {
		const row = y * w;
		let win = 0;
		for (let x = -radius; x <= radius; x++) {
			if (x >= 0 && x < w) win += bgmask[row + x];
		}
		for (let x = 0; x < w; x++) {
			tmp[row + x] = win > 0 ? 1 : 0;
			const outX = x - radius;
			const inX = x + radius + 1;
			if (outX >= 0) win -= bgmask[row + outX];
			if (inX < w) win += bgmask[row + inX];
		}
	}
	for (let x = 0; x < w; x++) {
		let win = 0;
		for (let y = -radius; y <= radius; y++) {
			if (y >= 0 && y < h) win += tmp[y * w + x];
		}
		for (let y = 0; y < h; y++) {
			dil[y * w + x] = win > 0 ? 1 : 0;
			const outY = y - radius;
			const inY = y + radius + 1;
			if (outY >= 0) win -= tmp[outY * w + x];
			if (inY < h) win += tmp[inY * w + x];
		}
	}

	const out = Buffer.alloc(n * 4, 0);
	let zeroCount = 0;
	for (let i = 0; i < n; i++) {
		const o = i * 4;
		if (bgmask[i]) {
			zeroCount++;
			continue;
		}
		const r0 = data[i * 3];
		const g0 = data[i * 3 + 1];
		const b0 = data[i * 3 + 2];
		if (dil[i]) {
			let af = 1 - Math.max(0, ex[i]) / bgEx;
			if (af < 0) af = 0;
			if (af > 1) af = 1;
			if (af < 0.03) {
				zeroCount++;
				continue;
			}
			if (af < 0.995) {
				let r1 = clampByte((r0 - (1 - af) * bg[0]) / af);
				let g1 = clampByte((g0 - (1 - af) * bg[1]) / af);
				let b1 = clampByte((b0 - (1 - af) * bg[2]) / af);
				const m = r1 > b1 ? r1 : b1;
				if (g1 > m) g1 = m;
				out[o] = r1;
				out[o + 1] = g1;
				out[o + 2] = b1;
				out[o + 3] = Math.round(af * 255);
				continue;
			}
		}
		out[o] = r0;
		out[o + 1] = g0;
		out[o + 2] = b0;
		out[o + 3] = 255;
	}

	const transparentFrac = zeroCount / n;
	if (transparentFrac < 0.15 || transparentFrac > 0.97) {
		throw new Error(
			`Unexpected transparent fraction ${transparentFrac.toFixed(3)} for ${inputPath} (bg=${bg})`,
		);
	}
	for (const corner of [0, w - 1, (h - 1) * w, n - 1]) {
		if (out[corner * 4 + 3] !== 0) {
			throw new Error(`Corner alpha not 0 for ${inputPath}`);
		}
	}

	fs.mkdirSync(path.dirname(outputPath), { recursive: true });
	await sharp(out, { raw: { width: w, height: h, channels: 4 } })
		.png({ compressionLevel: 9 })
		.toFile(outputPath);
	console.log(
		JSON.stringify({ out: outputPath, transparentFrac: +transparentFrac.toFixed(3), bg }),
	);
}

async function fullbleed(inputPath, outputPath, width, height) {
	let pipe = sharp(inputPath).removeAlpha();
	if (width && height) {
		pipe = pipe.resize(Number(width), Number(height), { fit: "cover" });
	}
	fs.mkdirSync(path.dirname(outputPath), { recursive: true });
	await pipe.webp({ quality: 88 }).toFile(outputPath);
	console.log(JSON.stringify({ out: outputPath }));
}

function escapeXml(s) {
	return s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

async function sheet(outputPath, bgHex, images) {
	if (images.length === 0 || images.length > 12) {
		throw new Error("sheet expects 1..12 images");
	}
	const cols = 4;
	const cellW = 380;
	const cellH = 340;
	const rows = Math.ceil(images.length / cols);
	const width = cols * cellW;
	const height = rows * cellH;
	const { r, g, b } = {
		r: parseInt(bgHex.slice(1, 3), 16),
		g: parseInt(bgHex.slice(3, 5), 16),
		b: parseInt(bgHex.slice(5, 7), 16),
	};

	const borderRects = [];
	const composites = [];
	for (let idx = 0; idx < images.length; idx++) {
		const cx = (idx % cols) * cellW;
		const cy = Math.floor(idx / cols) * cellH;
		borderRects.push(
			`<rect x="${cx + 6}" y="${cy + 6}" width="${cellW - 12}" height="${cellH - 12}" fill="none" stroke="#c9bfa8" stroke-width="1"/>`,
			`<text x="${cx + 12}" y="${cy + 26}" font-family="monospace" font-size="14" fill="#3b475c">${escapeXml(path.basename(images[idx]))}</text>`,
		);
		const buf = await sharp(images[idx])
			.resize(350, 290, { fit: "contain", background: { r, g, b, alpha: 0 } })
			.png()
			.toBuffer();
		composites.push({ input: buf, left: cx + 15, top: cy + 38 });
	}
	const baseSvg = Buffer.from(
		`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${borderRects.join("")}</svg>`,
	);
	await sharp({
		create: { width, height, channels: 4, background: bgHex },
	})
		.composite([{ input: baseSvg }, ...composites])
		.png()
		.toFile(outputPath);
	console.log(JSON.stringify({ sheet: outputPath }));
}

async function syncInfo() {
	const entries = {};
	const styleDirs = fs
		.readdirSync(ASSETS_DIR, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => d.name)
		.sort();
	for (const style of styleDirs) {
		const dir = path.join(ASSETS_DIR, style);
		for (const name of fs.readdirSync(dir).sort()) {
			if (!/\.(png|webp)$/i.test(name)) continue;
			const filePath = path.join(dir, name);
			const stat = fs.statSync(filePath);
			const meta = await sharp(filePath).metadata();
			const stats = await sharp(filePath).stats();
			const alphaMin = stats.channels[3] ? stats.channels[3].min : 255;
			entries[`${style}/${name}`] = {
				width: meta.width,
				height: meta.height,
				bytes: stat.size,
				transparent: Boolean(meta.hasAlpha) && alphaMin < 255,
			};
		}
	}
	const sorted = Object.fromEntries(
		Object.entries(entries).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
	);
	const infoPath = path.join(ROOT, "src/data/asset-info.json");
	fs.writeFileSync(infoPath, `${JSON.stringify(sorted, null, 2)}\n`);
	console.log(JSON.stringify({ total: Object.keys(sorted).length, infoPath }));
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "cutout") {
	await cutout(args[0], args[1]);
} else if (cmd === "fullbleed") {
	await fullbleed(args[0], args[1], args[2], args[3]);
} else if (cmd === "sheet") {
	await sheet(args[0], args[1], args.slice(2));
} else if (cmd === "sync-info") {
	await syncInfo();
} else {
	console.error(
		"Usage: line-wash-tools.mjs <cutout in out | fullbleed in out.webp [w h] | sheet out.png #hex imgs... | sync-info>",
	);
	process.exit(1);
}
