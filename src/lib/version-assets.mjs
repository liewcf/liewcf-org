import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as css from 'css-tree';
import { parse } from 'parse5';

const assetPath = /\.(?:css|m?js|avif|bmp|gif|ico|jpe?g|png|svg|webp|woff2?|ttf|otf|eot|mp4|m4v|webm|mov|og[agv]|mp3|m4a|wav|flac|aac|vtt)$/i;

function* elements(node) {
	if (node.tagName) yield node;
	for (const child of node.childNodes ?? []) yield* elements(child);
	if (node.content) yield* elements(node.content);
}

function attribute(node, name) {
	return node.attrs.find(attr => attr.name === name)?.value;
}

function assetAttributes(tag) {
	switch (tag.tagName) {
		case 'link':
			return /\b(stylesheet|preload|modulepreload|icon)\b/i.test(attribute(tag, 'rel')) ? ['href', 'imagesrcset'] : [];
		case 'meta':
			return /^(og:image(:url|:secure_url)?|twitter:image(:src)?)$/i.test(attribute(tag, 'property') || attribute(tag, 'name')) ? ['content'] : [];
		case 'img':
		case 'source': return ['src', 'srcset'];
		case 'video': return ['src', 'poster'];
		case 'script':
		case 'audio':
		case 'track': return ['src'];
		default: return [];
	}
}

// A candidate URL can contain commas (notably data URLs). Keep its descriptor intact.
function srcset(value, rewrite) {
	return value.replace(/([^\s,]\S*?)(,+(?=\s|$)|\s+[^,]*|$)/g, (_, url, suffix) => rewrite(url) + suffix);
}

function applyEdits(text, edits) {
	for (const { start, end, replacement } of edits.sort((a, b) => b.start - a.start)) {
		text = text.slice(0, start) + replacement + text.slice(end);
	}
	return text;
}

function versionCss(text, rewrite) {
	const edits = [];
	const ast = css.parse(text, { positions: true, parseCustomProperty: true });
	css.walk(ast, function (node) {
		const imported = node.type === 'String' && this.atrule?.name === 'import';
		if (!imported && node.type !== 'Url') return;
		const updated = rewrite(node.value);
		if (updated === node.value) return;
		const quoted = css.string.encode(updated);
		edits.push({
			start: node.loc.start.offset, end: node.loc.end.offset,
			replacement: imported ? quoted : `url(${quoted})`,
		});
	});
	return applyEdits(text, edits);
}

export function versionAssets(dir, site) {
	const root = fileURLToPath(dir);
	const files = readdirSync(root, { recursive: true });
	const assets = new Map(files.filter(file => assetPath.test(file)).map(file => ['/' + file.split(sep).join('/'), file]));
	const versions = new Map();
	const processing = new Set();

	// Resolve imports and font/image dependencies first. Hash the CSS actually served.
	function version(path) {
		if (versions.has(path)) return versions.get(path);
		if (processing.has(path)) throw new Error(`Circular stylesheet import: ${path}`);
		processing.add(path);
		const file = join(root, assets.get(path));
		let bytes = readFileSync(file);
		if (/\.css$/i.test(path)) {
			const base = new URL(path, site);
			const original = bytes.toString('utf8');
			bytes = versionCss(original, value => rewrite(value, base));
			if (bytes !== original) writeFileSync(file, bytes);
		}
		const digest = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
		versions.set(path, digest);
		processing.delete(path);
		return digest;
	}

	function rewrite(value, base) {
		if (!value || value.startsWith('#') || /^(data|blob):/i.test(value)) return value;
		const url = new URL(value, base);
		if (url.origin !== site.origin || !assetPath.test(url.pathname)) return value;
		const path = decodeURIComponent(url.pathname);
		if (!assets.has(path)) throw new Error(`Missing asset in ${base.pathname}: ${value}`);
		url.searchParams.set('v', version(path));
		return value.split(/[?#]/, 1)[0] + url.search + url.hash;
	}

	for (const path of assets.keys()) {
		if (/\.css$/i.test(path)) version(path);
	}

	for (const file of files.filter(file => file.endsWith('.html'))) {
		const path = join(root, file);
		const html = readFileSync(path, 'utf8');
		const tags = [...elements(parse(html, { sourceCodeLocationInfo: true }))];
		const base = tags.find(tag => tag.tagName === 'base' && attribute(tag, 'href'));
		const page = new URL(file.replace(/(^|\/)index\.html$/, '$1'), site);
		const baseUrl = base ? new URL(attribute(base, 'href'), page) : page;
		const edits = [];
		for (const tag of tags) {
			for (const name of assetAttributes(tag)) {
				const value = attribute(tag, name);
				if (!value) continue;
				const updated = name.endsWith('srcset') ? srcset(value, url => rewrite(url, baseUrl)) : rewrite(value, baseUrl);
				if (updated === value) continue;
				const { startOffset, endOffset } = tag.sourceCodeLocation.attrs[name];
				const escaped = updated.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
				edits.push({ start: startOffset, end: endOffset, replacement: `${name}="${escaped}"` });
			}
		}
		if (edits.length) writeFileSync(path, applyEdits(html, edits));
	}
}
