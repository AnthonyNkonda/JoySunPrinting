const fs = require('fs');

const port = Number(process.argv[2] || 9333);
const output = process.argv[3];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let target;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const pages = await response.json();
      target = pages.find((page) => page.type === 'page');
      if (target) break;
    } catch {}
    await sleep(250);
  }
  if (!target) throw new Error('Chrome DevTools page target unavailable');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const packet = JSON.parse(event.data);
    const handler = pending.get(packet.id);
    if (!handler) return;
    pending.delete(packet.id);
    if (packet.error) handler.reject(new Error(packet.error.message));
    else handler.resolve(packet.result);
  });

  function call(method, params = {}) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await call('Page.enable');
  await call('Runtime.enable');
  const results = [];
  for (const width of [1024, 1280, 1440]) {
    await call('Emulation.setDeviceMetricsOverride', {
      width, height: 360, deviceScaleFactor: 1, mobile: false,
      screenWidth: width, screenHeight: 360,
    });
    for (const lang of ['fr', 'en']) {
      await call('Runtime.evaluate', {
        expression: `window.I18N.setLanguage('${lang}')`, returnByValue: true,
      });
      const metrics = await call('Runtime.evaluate', {
        expression: `(() => {const r=s=>{const b=document.querySelector(s).getBoundingClientRect();return {left:Math.round(b.left),right:Math.round(b.right),width:Math.round(b.width)}};const links=[...document.querySelectorAll('.nav-menu .nav-link')];return {width:innerWidth,lang:document.documentElement.lang,logo:r('.site-logo'),nav:r('.nav-menu'),actions:r('.header-actions'),links:links.map(a=>({text:a.textContent.trim(),width:Math.round(a.getBoundingClientRect().width),nowrap:getComputedStyle(a).whiteSpace})),overflow:[...document.querySelectorAll('.site-header .container > *')].some(e=>{const b=e.getBoundingClientRect();return b.left<0||b.right>innerWidth})}})()`,
        returnByValue: true,
      });
      results.push({ type: 'desktop', width, lang, metrics: metrics.result.value });
      await sleep(50);
      const screenshot = await call('Page.captureScreenshot', { format: 'png', fromSurface: true });
      fs.writeFileSync(`${output}/nav-${lang}-${width}.png`, Buffer.from(screenshot.data, 'base64'));
    }
  }

  for (const width of [320, 390]) {
    await call('Emulation.setDeviceMetricsOverride', {
      width, height: 844, deviceScaleFactor: 1, mobile: false,
      screenWidth: width, screenHeight: 844,
    });
    for (const lang of ['fr', 'en']) {
      for (const open of [false, true]) {
        await call('Runtime.evaluate', {
          expression: `(() => {window.I18N.setLanguage('${lang}');const b=document.querySelector('.mobile-nav-toggle'),d=document.querySelector('.mobile-drawer');if(d.classList.contains('open'))b.click();if(${open})b.click()})()`,
          returnByValue: true,
        });
        const metrics = await call('Runtime.evaluate', {
          expression: `(() => {const r=s=>{const b=document.querySelector(s).getBoundingClientRect();return {left:Math.round(b.left),right:Math.round(b.right),width:Math.round(b.width)}};return {width:innerWidth,lang:document.documentElement.lang,logo:r('.site-logo'),actions:r('.header-actions'),cta:getComputedStyle(document.querySelector('.header-quote-cta')).display,burger:r('.mobile-nav-toggle'),drawer:getComputedStyle(document.querySelector('.mobile-drawer')).display,drawerOpen:document.querySelector('.mobile-drawer').classList.contains('open'),overflow:[...document.querySelectorAll('.site-header .container > *')].some(e=>{const b=e.getBoundingClientRect();return b.left<0||b.right>innerWidth})}})()`,
          returnByValue: true,
        });
        results.push({ type: open ? 'mobile-open' : 'mobile-closed', width, lang, metrics: metrics.result.value });
        await sleep(50);
        const screenshot = await call('Page.captureScreenshot', { format: 'png', fromSurface: true });
        fs.writeFileSync(`${output}/nav-mobile-${lang}-${width}-${open ? 'open' : 'closed'}.png`, Buffer.from(screenshot.data, 'base64'));
      }
    }
  }
  ws.close();
  console.log(JSON.stringify(results, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
