#!/usr/bin/env node
/**
 * Start or stop the Vite dev server of a ticket's worktree, in the background.
 *
 *   node scripts/dev-server.mjs start <ticket-number>   prints the URL when the server answers
 *   node scripts/dev-server.mjs stop                    stops the server started from this folder
 *
 * The port is 5200 + the ticket number, so parallel worktrees never share a port and the URL is
 * known without parsing Vite's output. State lives in .dev-server.json (ignored by git),
 * Vite's output in .dev-server.log.
 */
import {spawn, execSync} from 'node:child_process';
import {existsSync, openSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import http from 'node:http';

const STATE_FILE = '.dev-server.json';
const LOG_FILE = '.dev-server.log';
const BASE_PATH = '/trading-pwa/'; // must match `base` in vite.config.ts
const PORT_BASE = 5200;
const START_TIMEOUT_MS = 60_000;

const [command, arg] = process.argv.slice(2);

const urlFor = (port) => `http://localhost:${port}${BASE_PATH}`;

const answers = (port) =>
    new Promise((resolve) => {
        const req = http.get(urlFor(port), (res) => {
            res.resume();
            resolve(res.statusCode !== undefined && res.statusCode < 500);
        });
        req.on('error', () => resolve(false));
        req.setTimeout(1000, () => {
            req.destroy();
            resolve(false);
        });
    });

const readState = () => (existsSync(STATE_FILE) ? JSON.parse(readFileSync(STATE_FILE, 'utf8')) : null);

const killTree = (pid) => {
    try {
        if (process.platform === 'win32') {
            execSync(`taskkill /PID ${pid} /T /F`, {stdio: 'ignore'});
        } else {
            process.kill(-pid, 'SIGTERM');
        }
    } catch {
        // already gone
    }
};

const start = async () => {
    const ticket = Number.parseInt(arg ?? '', 10);
    if (Number.isNaN(ticket) || ticket < 0) {
        console.error('usage: node scripts/dev-server.mjs start <ticket-number>');
        process.exit(2);
    }
    const port = PORT_BASE + ticket;

    const existing = readState();
    if (existing && (await answers(existing.port))) {
        console.log(`already running: ${urlFor(existing.port)}`);
        return;
    }
    if (await answers(port)) {
        console.error(`port ${port} is taken by another process (not started from this folder)`);
        process.exit(1);
    }

    const log = openSync(LOG_FILE, 'w');
    const child = spawn(`npm run dev -- --port ${port} --strictPort`, {
        detached: true,
        shell: true,
        stdio: ['ignore', log, log],
        windowsHide: true,
    });
    child.unref();
    writeFileSync(STATE_FILE, JSON.stringify({pid: child.pid, port}));

    const deadline = Date.now() + START_TIMEOUT_MS;
    while (Date.now() < deadline) {
        if (await answers(port)) {
            console.log(`started: ${urlFor(port)}`);
            return;
        }
        await new Promise((r) => setTimeout(r, 500));
    }
    killTree(child.pid);
    rmSync(STATE_FILE, {force: true});
    console.error(`dev server did not answer within ${START_TIMEOUT_MS / 1000}s, see ${LOG_FILE}`);
    process.exit(1);
};

const stop = () => {
    const state = readState();
    if (!state) {
        console.log('no dev server started from this folder');
        return;
    }
    killTree(state.pid);
    rmSync(STATE_FILE, {force: true});
    console.log(`stopped: port ${state.port}`);
};

if (command === 'start') {
    await start();
} else if (command === 'stop') {
    stop();
} else {
    console.error('usage: node scripts/dev-server.mjs start <ticket-number> | stop');
    process.exit(2);
}
