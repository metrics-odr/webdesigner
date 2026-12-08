// Edita um print real: cobre dados pessoais e escreve dados fictícios com a mesma fonte do produto (Geist).
// Uso: node edit.cjs <spec.cjs>   (spec: src, ops, crops). Saídas em ../assets/prints/editadas/
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const spec = require(path.resolve(process.argv[2]));
  const root = __dirname, prints = path.join(root, '../assets/prints'), outDir = path.join(prints, 'editadas');
  fs.mkdirSync(outDir, { recursive: true });
  const img = 'data:image/png;base64,' + fs.readFileSync(path.join(prints, spec.src)).toString('base64');
  const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'geist.woff2')).toString('base64');
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent('<canvas id=c></canvas>');
  const res = await p.evaluate(async ({ img, font, ops, crops, mobile }) => {
    const ff = new FontFace('Geist', `url(${font})`, { weight: '100 900' }); await ff.load(); document.fonts.add(ff);
    const im = new Image(); im.src = img; await im.decode();
    const c = document.getElementById('c'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    const px = (X, Y) => { const d = x.getImageData(X, Y, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
    const col = (v) => Array.isArray(v) ? px(v[0], v[1]) : v;
    for (const o of ops) {
      const [t, ...a] = o;
      if (t === 'rect') { const [X, Y, W, H, f] = a; x.fillStyle = col(f); x.fillRect(X, Y, W, H); }
      else if (t === 'text') { // ['text', cx|x, cy, 'texto', {size,weight,color,align,fit:[original,largura],bg:[x,y,w,h,fill]}]
        const [X, Y, s, op = {}] = a;
        if (op.fit) { x.font = `${op.weight || 400} 100px Geist`; op.size = Math.round(op.fit[1] / x.measureText(op.fit[0]).width * 1000) / 10; (window.__sz = window.__sz || []).push(op.fit[0].slice(0, 24) + ' -> ' + op.size); }
        if (op.bg) { x.fillStyle = col(op.bg[4]); x.fillRect(op.bg[0], op.bg[1], op.bg[2], op.bg[3]); }
        x.font = `${op.weight || 400} ${op.size || 14}px Geist`; x.fillStyle = op.color || '#111'; x.textAlign = op.align || 'left'; x.textBaseline = 'middle';
        if (op.ls) x.letterSpacing = op.ls + 'px'; else x.letterSpacing = '0px';
        x.fillText(s, X, Y); }
      else if (t === 'meta') { // ['meta', xAncora, cy, texto, {size,color,align:'left'|'right',mark:'dot'|'ring',markColor,off,fit,cover:[x,y,w,h,fill]}]
        const [X, Y, s, op = {}] = a; if (op.cover) { x.fillStyle = col(op.cover[4]); x.fillRect(op.cover[0], op.cover[1], op.cover[2], op.cover[3]); }
        let sz = op.size || 12; if (op.fit) { x.font = `400 100px Geist`; sz = op.fit[1] / x.measureText(op.fit[0]).width * 100; }
        x.font = `400 ${sz}px Geist`; x.letterSpacing = '0px'; x.textBaseline = 'middle'; x.textAlign = 'left'; const w = x.measureText(s).width, off = op.off ?? 8;
        const tx = op.align === 'right' ? X - w : X + off, mx = op.align === 'right' ? tx - off : X;
        x.fillStyle = op.color || '#6c6b7a'; x.fillText(s, tx, Y);
        x.beginPath(); x.arc(mx, Y + .5, op.align === 'right' ? 4 : 3.2, 0, 7);
        if (op.mark === 'ring') { x.strokeStyle = op.markColor; x.lineWidth = 1.3; x.stroke(); } else { x.fillStyle = op.markColor || '#4a64e2'; x.fill(); } }
      else if (t === 'chip') { // ['chip', xEsq, cy, texto, {size,weight,color,bg,h,padL,padR,dot,arrow,cover,fit}]
        const [X, Y, s, op = {}] = a; if (op.cover) { x.fillStyle = col(op.cover[4]); x.fillRect(op.cover[0], op.cover[1], op.cover[2], op.cover[3]); }
        x.font = `${op.weight || 500} ${op.size || 12}px Geist`; x.letterSpacing = '0px'; const w = x.measureText(s).width, pl = op.padL ?? 9, pr = op.padR ?? 10, gap = op.dot ? 8 : 0, ar = op.arrow ? 16 : 0, h = op.h || 15;
        const W = pl + (op.dot ? 6 : 0) + gap + w + ar + pr - (op.dot ? 0 : 0); x.fillStyle = col(op.bg); x.beginPath(); x.roundRect(X, Y - h / 2, W, h, h / 2); x.fill();
        let cx = X + pl; if (op.dot) { x.fillStyle = op.color; x.beginPath(); x.arc(cx + 3, Y + .5, 3, 0, 7); x.fill(); cx += 6 + gap; }
        x.fillStyle = op.color; x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillText(s, cx, Y);
        if (op.arrow) { const ax = cx + w + 9; x.strokeStyle = op.color; x.lineWidth = 1.4; x.beginPath(); x.moveTo(ax - 3, Y - 1); x.lineTo(ax, Y + 2); x.lineTo(ax + 3, Y - 1); x.stroke(); } }
      else if (t === 'pill') { // ['pill', cx, cy, texto, {size,color,bg,h,pad,cover,fit}]  pílula centrada
        const [X, Y, s, op = {}] = a; if (op.cover) { x.fillStyle = col(op.cover[4]); x.fillRect(op.cover[0], op.cover[1], op.cover[2], op.cover[3]); }
        x.font = `400 ${op.size || 12}px Geist`; x.letterSpacing = '0px'; const w = x.measureText(s).width, pd = op.pad ?? 10, h = op.h || 19;
        x.fillStyle = col(op.bg); x.beginPath(); x.roundRect(X - w / 2 - pd, Y - h / 2, w + 2 * pd, h, h / 2); x.fill();
        x.fillStyle = op.color; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(s, X, Y); }
      else if (t === 'avatar') { // ['avatar', cx, cy, r, fill, letters, textColor, size]
        const [X, Y, r, f, L, tc, sz] = a; x.fillStyle = col(f); x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill();
        x.font = `600 ${sz || r * .85}px Geist`; x.fillStyle = tc || '#6d4aff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(L, X, Y + 1); }
      else if (t === 'recolor') { // ['recolor', x,y,w,h, fn-string]  fn(r,g,b)->[r,g,b]|null
        const [X, Y, W, H, fn] = a; const f = new Function('r', 'g', 'b', fn); const d = x.getImageData(X, Y, W, H);
        for (let i = 0; i < d.data.length; i += 4) { const n = f(d.data[i], d.data[i + 1], d.data[i + 2]); if (n) { d.data[i] = n[0]; d.data[i + 1] = n[1]; d.data[i + 2] = n[2]; } }
        x.putImageData(d, X, Y); }
      else if (t === 'copy') { const [sx, sy, w, h, dx, dy] = a; const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; tmp.getContext('2d').drawImage(c, sx, sy, w, h, 0, 0, w, h); x.drawImage(tmp, dx, dy); }
    }
    const out = { full: c.toDataURL('image/png'), __sz: JSON.stringify(window.__sz || []) };
    for (const [n, [X, Y, W, H, S]] of Object.entries(crops || {})) {
      const k = document.createElement('canvas'); const sc = S || 1; k.width = W * sc; k.height = H * sc; const kx = k.getContext('2d'); kx.imageSmoothingQuality = 'high'; kx.drawImage(c, X, Y, W, H, 0, 0, W * sc, H * sc); out[n] = k.toDataURL('image/png'); }
    // versão mobile: recompõe blocos reais (pixels copiados) em coluna única, sem inventar nada
    for (const [n, m] of Object.entries(mobile || {})) {
      const c2 = document.createElement('canvas'); c2.width = c.width; c2.height = c.height; const c2x = c2.getContext('2d'); c2x.drawImage(c, 0, 0);
      for (const [X, Y, W, H] of m.clean || []) { c2x.fillStyle = m.cleanFill || 'rgb(246,246,249)'; c2x.fillRect(X, Y, W, H); }
      const S = m.scale || 2, k = document.createElement('canvas'); k.width = m.w * S; k.height = m.h * S; const kx = k.getContext('2d');
      kx.scale(S, S); kx.imageSmoothingQuality = 'high'; if (m.bg !== 'transparent') { kx.fillStyle = m.bg || '#f6f6f9'; kx.fillRect(0, 0, m.w, m.h); }
      if (m.dots) { kx.fillStyle = '#d6d8e0'; for (let Y = 8; Y < m.h; Y += 16) for (let X = 8; X < m.w; X += 16) { kx.beginPath(); kx.arc(X, Y, .9, 0, 7); kx.fill(); } }
      for (const b of m.bands || []) { kx.fillStyle = b[4]; kx.fillRect(b[0], b[1], b[2], b[3]); }
      for (const q of m.shapes || []) { kx.beginPath(); kx.roundRect(q.x, q.y, q.w, q.h, q.r || 0); if (q.fill) { kx.fillStyle = q.fill; kx.fill(); } if (q.stroke) { kx.strokeStyle = q.stroke; kx.lineWidth = q.lw || 1; kx.stroke(); } }
      for (const l of m.links || []) { kx.strokeStyle = '#aab0bd'; kx.lineWidth = 1.5; kx.beginPath(); kx.moveTo(l[0], l[1]); kx.bezierCurveTo(l[0], (l[1] + l[3]) / 2, l[2], (l[1] + l[3]) / 2, l[2], l[3]); kx.stroke();
        for (const [px, py] of [[l[0], l[1]], [l[2], l[3]]]) { kx.fillStyle = '#9aa3b5'; kx.strokeStyle = '#e8eaf0'; kx.lineWidth = 2; kx.beginPath(); kx.arc(px, py, 4.5, 0, 7); kx.fill(); kx.stroke(); } }
      for (const it of m.items) { if (it.txt) { const q = it.txt; kx.font = `${q.weight || 400} ${q.size || 12}px Geist`; kx.letterSpacing = '0px'; kx.fillStyle = q.color || '#111'; kx.textBaseline = 'middle'; kx.textAlign = 'left'; (q.lines || [q.s]).forEach((l, i) => kx.fillText(l, q.x, q.y + i * (q.lh || 20))); continue; }
        const [sx, sy, w, h] = it.s, K = it.k || 1; const r = (it.r ?? 9) * K, m = (it.m ?? 7), dx = it.d[0], dy = it.d[1];
        kx.save(); kx.beginPath(); kx.roundRect(dx - m * K, dy, (w + 2 * m) * K, h * K, r); kx.clip(); kx.drawImage(c2, sx - m, sy, w + 2 * m, h, dx - m * K, dy, (w + 2 * m) * K, h * K); kx.restore(); }
      out[n] = k.toDataURL('image/png');
    }
    return out;
  }, { img, font, ops: spec.ops, crops: spec.crops, mobile: spec.mobile });
  if (res.__sz !== '[]') console.log(res.__sz); delete res.__sz;
  for (const [n, d] of Object.entries(res)) fs.writeFileSync(path.join(outDir, `${spec.name}${n === 'full' ? '' : '-' + n}.png`), Buffer.from(d.split(',')[1], 'base64'));
  await b.close(); console.log('ok', spec.name, Object.keys(res).join(','));
})();
