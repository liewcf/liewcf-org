import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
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
	// Simulate a future static demo with no Astro imports or version helpers.
	const demo = resolve(fixture, 'public/demos/asset-fixture');
	await mkdir(demo);
	await writeFile(resolve(demo, 'theme.css'), `@import "./type.css";
body { background: url(./poster.svg?mode=light#icon); mask: url(#local); }
/* url(missing.png) */
a::after { content: "url(missing.svg)" }`);
	await writeFile(resolve(demo, 'type.css'), '@font-face { font-family: Test; src: url("./test.woff2") }');
	await writeFile(resolve(demo, 'test.woff2'), 'font fixture');
	await writeFile(resolve(demo, 'poster.svg'), '<svg/>');
	await writeFile(resolve(demo, 'app.js'), 'console.log("fixture")');
	await writeFile(resolve(demo, 'index.html'), `<link rel="stylesheet" href="./theme.css?mode=dark&amp;v=old#theme">
<link rel="preload" as="image" imagesrcset="./poster.svg 1x, https://example.org/img.png 2x">
<img src="./poster.svg" srcset="data:image/png;base64,AAAA 1x, ./poster.svg 2x">
<video poster="./poster.svg"><source src="https://example.org/video.mp4"></video>
<script src="/demos/asset-fixture/app.js"></script>
<script src="https://example.org/vendor.js"></script>
<script>const sample = '<script src="/missing.js">';</script>`);
	execFileSync(process.execPath, [resolve(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
		cwd: fixture, stdio: 'inherit',
	});

	const page = await output('demos/asset-fixture/index.html');
	const version = async (file) => createHash('sha256').update(await output('demos/asset-fixture/' + file)).digest('hex').slice(0, 16);
	assert.ok(page.includes(`./theme.css?mode=dark&amp;v=${await version('theme.css')}#theme`));
	assert.ok(page.includes(`/demos/asset-fixture/app.js?v=${await version('app.js')}`));
	assert.ok(page.includes('src="https://example.org/vendor.js"'));
	assert.ok(page.includes('src="/missing.js"'));

	const poster = `./poster.svg?v=${await version('poster.svg')}`;
	assert.ok(page.includes(`imagesrcset="${poster} 1x, https://example.org/img.png 2x"`));
	assert.ok(page.includes(`srcset="data:image/png;base64,AAAA 1x, ${poster} 2x"`));
	assert.ok(page.includes(`poster="${poster}"`));
	assert.ok(page.includes('src="https://example.org/video.mp4"'));
	const theme = await output('demos/asset-fixture/theme.css');
	assert.ok(theme.includes(`./type.css?v=${await version('type.css')}`));
	assert.ok(theme.includes(`./poster.svg?mode=light&v=${await version('poster.svg')}#icon`));
	assert.ok(theme.includes('mask: url(#local)'));
	assert.ok(theme.includes('/* url(missing.png) */'));
	assert.ok(theme.includes('content: "url(missing.svg)"'));
	assert.ok((await output('demos/asset-fixture/type.css')).includes(`./test.woff2?v=${await version('test.woff2')}`));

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
