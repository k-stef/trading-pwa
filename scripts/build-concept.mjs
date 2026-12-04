#!/usr/bin/env node
/**
 * Export a click dummy as ONE self-contained HTML file that can be sent around.
 *
 *   node scripts/build-concept.mjs <name>      concepts/<name>/ -> concepts/out/<name>.html
 *
 * The page is bundled with the app's real theme and components (React and MUI included, about
 * 0.5 MB), its script and styles are inlined. It opens from a disk, a mail or a chat without a
 * server. Only the font is loaded from the web; without network the browser falls back to
 * Helvetica/Arial. No extra dependency: it uses the repo's Vite.
 */
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import {build} from 'vite';

const name = process.argv[2];
if (!name || !/^[a-z0-9-]+$/.test(name)) {
    console.error('usage: node scripts/build-concept.mjs <name>   (lower case, digits, hyphens)');
    process.exit(2);
}

const root = path.resolve('concepts', name);
if (!existsSync(path.join(root, 'index.html'))) {
    console.error(`concepts/${name}/index.html not found`);
    process.exit(2);
}

/** Run the finished file in jsdom: it must render something into #root and throw no script error. */
async function smokeTest(html) {
    let jsdom;
    try {
        jsdom = await import('jsdom'); // comes with jest-environment-jsdom
    } catch {
        console.log('smoke test skipped: jsdom not found');
        return;
    }
    const errors = [];
    const virtualConsole = new jsdom.VirtualConsole();
    virtualConsole.on('jsdomError', (e) => errors.push(String(e.message ?? e).slice(0, 200)));
    const dom = new jsdom.JSDOM(html, {
        runScripts: 'dangerously',
        url: 'file:///dummy.html',
        virtualConsole,
        pretendToBeVisual: true,
    });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const rendered = dom.window.document.getElementById('root')?.children.length ?? 0;
    dom.window.close();
    if (errors.length > 0 || rendered === 0) {
        console.error(`smoke test FAILED: ${rendered === 0 ? 'nothing rendered. ' : ''}${errors.join(' | ')}`);
        process.exit(1);
    }
    console.log('smoke test OK: the page renders without script errors');
}

const tmp = mkdtempSync(path.join(tmpdir(), 'concept-'));
try {
    await build({
        configFile: false,
        root,
        base: './',
        logLevel: 'warn',
        plugins: [react()],
        build: {
            outDir: tmp,
            emptyOutDir: true,
            modulePreload: false,
            cssCodeSplit: false,
            assetsInlineLimit: 100_000_000,
            rollupOptions: {output: {format: 'iife', inlineDynamicImports: true}},
        },
    });

    let html = readFileSync(path.join(tmp, 'index.html'), 'utf8');

    // Local stylesheets: inline them.
    html = html.replace(/<link[^>]*rel="stylesheet"[^>]*href="(\.[^"]+)"[^>]*>/g, (_match, href) => {
        const css = readFileSync(path.join(tmp, href), 'utf8');
        return `<style>${css}</style>`;
    });

    // Local scripts: inline them as classic scripts and run them at the end of <body>, because
    // the page needs #root to exist (module scripts were deferred, classic ones are not).
    const scripts = [];
    html = html.replace(/<script[^>]*src="(\.[^"]+)"[^>]*><\/script>/g, (_match, src) => {
        const js = readFileSync(path.join(tmp, src), 'utf8').replace(/<\/script/gi, '<\\/script');
        scripts.push(`<script>${js}</script>`);
        return '';
    });
    if (scripts.length === 0) {
        throw new Error('no script found in the built page');
    }
    // A function, not a string: the bundle contains `$&`, `$'` and the like, which String.replace
    // would treat as replacement patterns.
    html = html.replace('</body>', () => `${scripts.join('\n')}\n</body>`);

    const outDir = path.resolve('concepts', 'out');
    mkdirSync(outDir, {recursive: true});
    const outFile = path.join(outDir, `${name}.html`);
    writeFileSync(outFile, html);
    console.log(`written: concepts/out/${name}.html (${Math.round(statSync(outFile).size / 1024)} KB)`);

    await smokeTest(html);
} finally {
    rmSync(tmp, {recursive: true, force: true});
}
