import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const scratch = resolve(root, '.astro');
await mkdir(scratch, { recursive: true });
const fixture = await mkdtemp(resolve(scratch, 'fixtures-'));
const output = (path) => readFile(resolve(fixture, 'dist', path), 'utf8');

try {
	for (const path of ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json', 'tests/fixtures/updates']) {
		await cp(resolve(root, path), resolve(fixture, path), { recursive: true });
	}
	await cp(resolve(root, 'tests/fixtures/updates/published-valid.md'),
		resolve(fixture, 'src/content/updates/acceptance-fixture.md'), { force: false, errorOnExist: true });
	await cp(resolve(root, 'tests/properties/catalog.ts'), resolve(fixture, 'src/pages/catalog-check.json.ts'),
		{ force: false, errorOnExist: true });
	execFileSync(process.execPath, [resolve(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
		cwd: fixture, stdio: 'inherit',
	});

	assert.equal(await output('catalog-check.json'), 'passed');
	const detail = await output('updates/acceptance-fixture/index.html');
	assert.ok(detail.includes('Published Update fixture'));
	assert.ok(detail.includes('This fixture exercises the published Update body.'));
	assert.ok(detail.includes('href="/projects/imagezoom/"'));
	assert.ok((await output('projects/imagezoom/index.html')).includes('Published Update fixture'));
	for (const path of ['updates/rss.xml', 'sitemap.xml']) {
		assert.ok((await output(path)).includes('https://liewcf.org/updates/acceptance-fixture/'), path);
	}
} finally {
	await rm(fixture, { recursive: true, force: true });
}
