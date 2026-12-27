'use strict';
// Chrome sin ventana manejado por CDP, sin dependencias (Node 22+). Lo usa partida.js.
const { spawn } = require('child_process'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f => fs.existsSync(f));
const wait = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
function servidor(dir, port = 0) {
  return new Promise(ok => { const s = http.createServer((q, r) => {
    let f = path.join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
    if (s.caido) return q.socket.destroy();
    fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(e ? '' : b); }); }).listen(port, '127.0.0.1', () => ok(s)); });
}
async function abrir({ w = 1280, h = 800, movil = false, args = [] } = {}) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'valigia-')), p = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--no-first-run', '--mute-audio', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', '--autoplay-policy=no-user-gesture-required', '--user-data-dir=' + perfil, ...args, 'about:blank'], { stdio: 'ignore' });
  const pf = path.join(perfil, 'DevToolsActivePort'); for (let i = 0; i < 100 && !fs.existsSync(pf); i++) await wait(100); await wait(200);
  const port = fs.readFileSync(pf, 'utf8').split('\n')[0], pg = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page');
  const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => (ws.onopen = r)); let n = 0; const pend = new Map(), errores = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const [a, b] = pend.get(m.id); pend.delete(m.id); m.error ? b(new Error(m.error.message)) : a(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errores.push(m.params.args.map(a => a.description || a.value).join(' '));
    else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errores.push(m.params.entry.text + ' ' + (m.params.entry.url || '')); };
  ws.onclose = () => { for (const [, b] of pend.values()) b(new Error('Chrome se ha cerrado')); pend.clear(); };   // sin esto, una respuesta que no llega deja la prueba esperando para siempre
  const cdp = (method, params = {}) => new Promise((a, b) => { pend.set(++n, [a, b]); ws.send(JSON.stringify({ id: n, method, params })); });
  await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Log.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: movil ? 2 : 1, mobile: movil }); if (movil) { await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await cdp('Emulation.setEmitTouchEventsForMouse', { enabled: true, configuration: 'mobile' }); }
  const ev = async x => { const r = await cdp('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  return { cdp, ev, errores, ir: async u => { await cdp('Page.navigate', { url: u }); await wait(400); for (let i = 0; i < 80 && !await ev(`document.readyState==='complete'`).catch(() => 0); i++) await wait(100); await wait(400); }, foto: async f => fs.writeFileSync(f, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64')),
    cerrar: async () => { const fin = new Promise(r => p.on('exit', r)); await Promise.race([cdp('Browser.close').catch(() => { }), wait(3000)]); ws.close(); await Promise.race([fin, wait(3000)]); await wait(300); try { fs.rmSync(perfil, { recursive: true, force: true }); } catch (e) { } } };
}
module.exports = { abrir, servidor, wait };
