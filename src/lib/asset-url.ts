import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Astro copies public files unchanged. Version their URLs when rendering static HTML.
export function assetUrl(path: `/${string}.css` | `/${string}.js`) {
	const bytes = readFileSync(join(process.cwd(), 'public', path));
	const version = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
	return `${path}?v=${version}`;
}
