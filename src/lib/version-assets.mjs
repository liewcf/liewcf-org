import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';

function* elements(node) {
	if (node.tagName) yield node;
	for (const child of node.childNodes ?? []) yield* elements(child);
	if (node.content) yield* elements(node.content);
}

function attribute(node, name) {
	return node.attrs.find(attr => attr.name === name)?.value;
}

// Edit just the URL attributes, leaving inline code and the rest of the HTML intact.
export async function versionAssets(dir, site) {
	const root = fileURLToPath(dir);
	const files = await readdir(root, { recursive: true });
	const versions = new Map();
	for (const file of files.filter(file => /\.(?:css|m?js)$/i.test(file))) {
		const bytes = await readFile(join(root, file));
		versions.set('/' + file.split(sep).join('/'), createHash('sha256').update(bytes).digest('hex').slice(0, 16));
	}

	for (const file of files.filter(file => file.endsWith('.html'))) {
		const path = join(root, file);
		let html = await readFile(path, 'utf8');
		const tags = [...elements(parse(html, { sourceCodeLocationInfo: true }))];
		const base = tags.find(tag => tag.tagName === 'base' && attribute(tag, 'href'));
		const page = new URL(file.replace(/(^|\/)index\.html$/, '$1'), site);
		const baseUrl = base ? new URL(attribute(base, 'href'), page) : page;
		const edits = [];
		for (const tag of tags) {
			const isLink = tag.tagName === 'link' && /\b(stylesheet|preload|modulepreload)\b/i.test(attribute(tag, 'rel'));
			if (tag.tagName !== 'script' && !isLink) continue;
			const name = isLink ? 'href' : 'src';
			const value = attribute(tag, name);
			if (!value) continue;
			const url = new URL(value, baseUrl);
			if (url.origin !== site.origin || !/\.(?:css|m?js)$/i.test(url.pathname)) continue;
			const version = versions.get(decodeURIComponent(url.pathname));
			if (!version) throw new Error(`Missing asset in ${file}: ${value}`);
			url.searchParams.set('v', version);
			const updated = value.split(/[?#]/, 1)[0] + url.search + url.hash;
			const { startOffset, endOffset } = tag.sourceCodeLocation.attrs[name];
			const escaped = updated.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
			edits.push({ startOffset, endOffset, text: `${name}="${escaped}"` });
		}
		for (const { startOffset, endOffset, text } of edits.sort((a, b) => b.startOffset - a.startOffset)) {
			html = html.slice(0, startOffset) + text + html.slice(endOffset);
		}
		if (edits.length) await writeFile(path, html);
	}
}
