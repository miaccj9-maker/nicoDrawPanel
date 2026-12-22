/**
 * Nico Draw Panel —— 装扮云存档（SillyTavern 服务端插件）
 *
 * 作用：把面板里的资料、头像/背景、快拍、相册、歌单、收藏，存到酒馆服务器的用户目录里，
 *      换设备、换访问地址、浏览器清了站点数据之后都能自动读回来。
 *
 * 安装（只需做一次）：
 *   1. 在 SillyTavern 根目录建文件夹  plugins/nicoDrawPanel
 *   2. 把这个文件复制过去并改名 index.js
 *        Linux / Termux:  cp nico-cloud-server.js plugins/nicoDrawPanel/index.js
 *        Windows:         新建 plugins\nicoDrawPanel\ ，把文件复制进去改名 index.js
 *   3. 编辑 SillyTavern 根目录的 config.yaml，加上（或改成）：
 *        enableServerPlugins: true
 *   4. 重启酒馆
 *
 * 数据存到这里：data/<你的用户名>/extensions/nicoDrawPanel/_cloud/
 * 前端面板会自动探测；探测不到就继续用本地存档，不会报错。
 */

const fs = require('fs');
const path = require('path');

const PLUGIN_ID = 'nicoDrawPanel';
const STORES = ['images', 'gallery', 'profile', 'playlists'];

function userRoot(req) {
    try {
        const dirs = req && req.user && req.user.directories;
        if (dirs && dirs.root) return dirs.root;
    } catch (e) { /* ignore */ }
    try {
        const handle = (req && req.user && (req.user.handle || req.user.profile && req.user.profile.handle)) || 'default-user';
        return path.join(process.cwd(), 'data', String(handle));
    } catch (e) { /* ignore */ }
    return path.join(process.cwd(), 'data', 'default-user');
}

function baseDir(req) {
    const dir = path.join(userRoot(req), 'extensions', PLUGIN_ID, '_cloud');
    try { fs.mkdirSync(dir, { recursive: true }); } catch (e) { /* ignore */ }
    return dir;
}

function safeStore(s) {
    const v = String(s == null ? '' : s);
    return STORES.indexOf(v) >= 0 ? v : '';
}

function safeKey(k) {
    let v = String(k == null ? '' : k).replace(/[^A-Za-z0-9_.\-]/g, '_');
    v = v.replace(/\.{2,}/g, '_').replace(/^[.\-_]+/, '').slice(0, 120);
    return v || 'k';
}

function readJson(file) {
    try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return null; }
}

function writeJson(file, val) {
    const txt = JSON.stringify(val === undefined ? null : val);
    fs.writeFileSync(file, txt, 'utf8');
    return Buffer.byteLength(txt);
}

async function init(router) {
    // 探测：前端用它判断服务端插件在不在
    router.get('/info', (req, res) => {
        try {
            const dir = baseDir(req);
            let files = 0, bytes = 0;
            const walk = (d) => {
                let list = [];
                try { list = fs.readdirSync(d, { withFileTypes: true }); } catch (e) { return; }
                for (const it of list) {
                    const p = path.join(d, it.name);
                    if (it.isDirectory()) { walk(p); continue; }
                    files++;
                    try { bytes += fs.statSync(p).size; } catch (e) { /* ignore */ }
                }
            };
            walk(dir);
            res.json({ ok: true, files, bytes, dir });
        } catch (e) {
            res.status(500).json({ ok: false, error: String(e && e.message || e) });
        }
    });

    // 全量读回
    router.get('/snapshot', (req, res) => {
        try {
            const dir = baseDir(req);
            const out = { app: 'nicoDrawPanel', v: 1, at: new Date().toISOString(), ls: {}, idb: {} };
            const ls = readJson(path.join(dir, '_ls.json'));
            if (ls && typeof ls === 'object') out.ls = ls;
            for (const st of STORES) {
                out.idb[st] = [];
                let names = [];
                try { names = fs.readdirSync(path.join(dir, st)); } catch (e) { continue; }
                for (const n of names) {
                    if (!/\.json$/i.test(n)) continue;
                    const v = readJson(path.join(dir, st, n));
                    if (v === null) continue;
                    out.idb[st].push({ k: decodeURIComponent(n.replace(/\.json$/i, '')), v });
                }
            }
            res.json(out);
        } catch (e) {
            res.status(500).json({ ok: false, error: String(e && e.message || e) });
        }
    });

    // 清空（下次 push 用）
    router.post('/reset', (req, res) => {
        try {
            const dir = baseDir(req);
            try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { /* ignore */ }
            fs.mkdirSync(dir, { recursive: true });
            res.json({ ok: true });
        } catch (e) {
            res.status(500).json({ ok: false, error: String(e && e.message || e) });
        }
    });

    // 单条写入：一次一张图/一个键，避免大 body 被拦
    router.post('/item', (req, res) => {
        try {
            const body = req.body || {};
            const st = safeStore(body.store);
            if (!st) return res.status(400).json({ ok: false, error: 'bad store' });
            const key = safeKey(body.key);
            const sd = path.join(baseDir(req), st);
            fs.mkdirSync(sd, { recursive: true });
            const bytes = writeJson(path.join(sd, encodeURIComponent(key) + '.json'), body.val);
            res.json({ ok: true, bytes });
        } catch (e) {
            res.status(500).json({ ok: false, error: String(e && e.message || e) });
        }
    });

    // 本地存储镜像（资料文字、歌单、顺序等）
    router.post('/ls', (req, res) => {
        try {
            const ls = (req.body && req.body.ls) || {};
            writeJson(path.join(baseDir(req), '_ls.json'), ls);
            res.json({ ok: true, keys: Object.keys(ls).length });
        } catch (e) {
            res.status(500).json({ ok: false, error: String(e && e.message || e) });
        }
    });
}

async function exit() { /* 无需清理 */ }

module.exports = {
    init,
    exit,
    info: {
        id: PLUGIN_ID,
        name: 'Nico Draw Panel Cloud',
        description: '装扮云存档：把面板的资料、头像/背景、快拍、相册、歌单、收藏存到酒馆用户目录，换设备或清缓存后可自动恢复。',
    },
};
