// PROTOTYPE - NOT FOR PRODUCTION
// Question: Hành trình Luyện Khí → Tiên có giữ người chơi chơi tiếp khi mỗi vùng mở kỳ ngộ, người, tông môn và một boss buộc phối hợp mọi thứ đã học?
// Date: 2026-11-30
// Every figure is drawn here in code: watercolour-anime look, soft gradients, ink outlines.
// Nothing is an emoji or a font symbol. Each enemy shape has its own silhouette.
'use strict';

const ART = (() => {
  let c; // the 2D context, set by ART.use(ctx)
  const TAU = Math.PI * 2;
  const INK = 'rgba(59,42,30,0.88)'; // sepia ink, never black (art bible §1)

  function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function shade(hex, k) { // k<0 darker, k>0 lighter
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    if (k < 0) { r *= 1 + k; g *= 1 + k; b *= 1 + k; } else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
    return `rgb(${r | 0},${g | 0},${b | 0})`;
  }
  function alpha(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function ell(x, y, rx, ry, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); }
  function fillStroke(fill, lw = 2, stroke = INK) { c.fillStyle = fill; c.fill(); if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.stroke(); } }
  function grad(x0, y0, x1, y1, a, b) { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  function rgrad(x, y, r, a, b) { const g = c.createRadialGradient(x, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  function poly(pts) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); }
  function line(x0, y0, x1, y1, w, col) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.stroke(); }
  function eye(x, y, r, col = '#ffe86a', pupil = '#1a1020') {
    ell(x, y, r, r * 0.8); fillStroke(col, 1.2);
    ell(x, y, r * 0.35, r * 0.7); c.fillStyle = pupil; c.fill();
    ell(x - r * 0.3, y - r * 0.3, r * 0.22, r * 0.22); c.fillStyle = '#fff'; c.fill();
  }

  // ---- Backgrounds: layered mountains in each region's palette, plus its own landmark ---------
  function background(reg, t, W, H) {
    c.fillStyle = grad(0, 0, 0, H, reg.sky[0], reg.sky[1]); c.fillRect(0, 0, W, H);
    const r = reg.realm;
    // sun / moon
    const moon = [3, 5, 6, 8].includes(r);
    ell(W * 0.78, H * 0.18, 46, 46); c.fillStyle = moon ? 'rgba(255,250,230,0.85)' : 'rgba(255,240,200,0.7)'; c.fill();
    ell(W * 0.78, H * 0.18, 80, 80); c.fillStyle = moon ? 'rgba(255,250,230,0.15)' : 'rgba(255,230,160,0.2)'; c.fill();
    // far clouds
    for (let i = 0; i < 6; i++) {
      const x = ((hash(r * 10 + i) * W + t * (6 + i * 2)) % (W + 300)) - 150, y = 60 + hash(i + r) * 160;
      cloud(x, y, 60 + hash(i * 3 + r) * 60, 'rgba(255,255,255,0.45)');
    }
    // three ridges
    reg.hills.forEach((col, k) => {
      const base = H * (0.42 + k * 0.13), amp = 120 - k * 30;
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W + 20; x += 20) {
        const n = Math.sin(x * 0.006 + r * 3 + k) * 0.5 + Math.sin(x * 0.017 + k * 5 + r) * 0.3 + Math.sin(x * 0.041 + r) * 0.2;
        const peak = r % 2 === 0 ? Math.abs(n) : n * 0.6 + 0.4;
        c.lineTo(x, base - peak * amp);
      }
      c.lineTo(W, H); c.closePath();
      c.fillStyle = grad(0, base - amp, 0, H, shade(col, 0.15), shade(col, -0.25)); c.fill();
      // mist band
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(0, base + 10, W, 18);
    });
    landmark(reg, t, W, H);
  }
  function cloud(x, y, s, col) {
    c.fillStyle = col;
    ell(x, y, s, s * 0.32); c.fill(); ell(x - s * 0.5, y + 4, s * 0.55, s * 0.25); c.fill(); ell(x + s * 0.55, y + 6, s * 0.6, s * 0.24); c.fill();
  }
  function landmark(reg, t, W, H) {
    const r = reg.realm, g = H * 0.72;
    c.save();
    if (r === 0) { // bamboo
      for (let i = 0; i < 9; i++) {
        const x = 30 + i * 34 + hash(i) * 10, top = 240 + hash(i + 9) * 120, sway = Math.sin(t + i) * 3;
        line(x, H, x + sway, top, 7, '#4e8a5a');
        for (let y = top + 30; y < H; y += 46) line(x - 4, y, x + 4, y, 2, '#2f5e3a');
        c.fillStyle = '#6fb07a'; for (let k = 0; k < 3; k++) { poly([x + sway, top + k * 30, x + sway + 26, top + k * 30 - 8, x + sway + 4, top + k * 30 + 4]); c.fill(); }
      }
    } else if (r === 1) { // reeds and lake
      c.fillStyle = 'rgba(120,200,230,0.35)'; c.fillRect(0, g, W, H - g);
      for (let i = 0; i < 40; i++) { const x = hash(i) * W, h = 30 + hash(i + 1) * 50; line(x, H, x + Math.sin(t + i) * 4, H - h, 2, '#3f6f5a'); }
    } else if (r === 2) { // stone pillars
      for (let i = 0; i < 5; i++) { const x = 60 + i * 260 + hash(i) * 60, h = 140 + hash(i + 3) * 120; poly([x, g + 30, x + 18, g - h, x + 52, g - h + 10, x + 70, g + 30]); fillStroke('#a8603a', 2); }
    } else if (r === 3) { // lanterns on dead trees
      for (let i = 0; i < 4; i++) {
        const x = 90 + i * 330, top = 260;
        line(x, H, x + 10, top, 10, '#241e34'); line(x + 10, top + 40, x + 70, top + 10, 5, '#241e34');
        const ly = top + 40 + Math.sin(t * 2 + i) * 4;
        ell(x + 64, ly, 12, 16); fillStroke('rgba(159,255,192,0.85)', 1.5);
        ell(x + 64, ly, 28, 30); c.fillStyle = 'rgba(159,255,192,0.15)'; c.fill();
      }
    } else if (r === 4) { // lava river
      c.fillStyle = grad(0, g, 0, H, '#ff9a3a', '#c02a10'); c.fillRect(0, g + 40, W, H - g - 40);
      for (let i = 0; i < 12; i++) { ell((i * 120 + t * 30) % W, g + 50 + hash(i) * 30, 30, 5); c.fillStyle = 'rgba(255,230,120,0.6)'; c.fill(); }
    } else if (r === 5) { // floating islands and stars
      for (let i = 0; i < 60; i++) { ell(hash(i) * W, hash(i + 70) * H * 0.6, 1.5, 1.5); c.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; c.fill(); }
      for (let i = 0; i < 3; i++) { const x = 200 + i * 400, y = 200 + Math.sin(t + i) * 10 + i * 30; poly([x - 70, y, x + 70, y, x + 20, y + 60, x - 10, y + 70]); fillStroke('#4a3e7a', 2); ell(x, y, 72, 10); fillStroke('#6a8a6a', 1.5); }
    } else if (r === 6) { // blood sea
      c.fillStyle = grad(0, g, 0, H, '#a02a3a', '#3a0a10'); c.fillRect(0, g + 30, W, H - g - 30);
      for (let i = 0; i < 8; i++) { const x = 80 + i * 160; line(x, g + 30, x - 6, g - 40 - hash(i) * 60, 4, '#e8dcc8'); }
    } else if (r === 7) { // palace roofs on clouds
      for (let i = 0; i < 3; i++) {
        const x = 160 + i * 420, y = 300 - i * 20;
        cloud(x, y + 50, 140, 'rgba(255,255,255,0.8)');
        c.fillStyle = '#c0302a'; c.fillRect(x - 40, y - 20, 80, 60);
        poly([x - 80, y - 20, x + 80, y - 20, x + 50, y - 50, x - 50, y - 50]); fillStroke('#e0b84a', 2);
        poly([x - 60, y - 50, x + 60, y - 50, x + 30, y - 75, x - 30, y - 75]); fillStroke('#e0b84a', 2);
      }
    } else if (r === 8) { // thunder clouds and the altar
      for (let i = 0; i < 5; i++) cloud(i * 300 + 80, 90 + hash(i) * 40, 160, 'rgba(40,40,70,0.7)');
      if (Math.sin(t * 3) > 0.96) { c.lineWidth = 3; c.strokeStyle = '#fff2a8'; c.beginPath(); c.moveTo(600, 100); c.lineTo(580, 200); c.lineTo(620, 220); c.lineTo(590, 330); c.stroke(); }
      poly([W / 2 - 300, g + 60, W / 2 + 300, g + 60, W / 2 + 240, g + 20, W / 2 - 240, g + 20]); fillStroke('#6a6e8a', 2);
    }
    c.restore();
  }

  // The cultivator: chibi ~2.5 heads tall (art bible §3, §5), layered Hán-style robes, a long
  // S-shaped silk ribbon behind, facing left. o.realm (0..9) grows the costume: jade belt, golden
  // core, nascent soul, cloud cloak, translucent hem, double ribbon, jade crown, thunder scar, gold.
  function cultivator(x, y, s, o, t) {
    // o: { robe, trim, school, wcol, aura, dark, pose ('idle'|'attack'|'hit'|'guard'), ring (0..1), realm }
    c.save(); c.translate(x, y); c.scale(s, s);
    const bob = Math.sin(t * 2) * 2, pose = o.pose || 'idle', R = o.realm || 0;
    const lean = pose === 'attack' ? -9 : pose === 'hit' ? 8 : 0;
    lawRing(0, 8, 64, o.ring || 0, o.aura || '#ffcf4a', t);
    if (o.aura) { ell(0, -70, 62, 92); c.fillStyle = alpha(o.aura.startsWith('#') ? o.aura : '#ffffff', 0.14); c.fill(); }
    if (R >= 9) { ell(0, -70, 80, 110); c.fillStyle = 'rgba(255,214,90,0.22)'; c.fill(); }
    c.translate(lean, bob);
    const robe = o.dark ? '#2a2236' : o.robe, trim = o.dark ? '#a02040' : o.trim, skin = o.dark ? '#8a7a9a' : '#f8e2d0';
    const robeHex = robe.startsWith('#') ? robe : '#888888';
    const hairCol = o.dark ? '#0a0a12' : '#2a1c1a';
    // long S ribbon(s) behind (player trait), two from Hợp Thể on
    for (let k = 0; k < (R >= 6 ? 2 : 1); k++) {
      const off = k * 10, w = Math.sin(t * 2.2 + k) * 8;
      c.beginPath(); c.moveTo(14, -78 + off);
      c.bezierCurveTo(60 + w, -96 + off, 30 - w, -40 + off, 74 + w, -20 + off);
      c.lineWidth = 7 - k * 2; c.strokeStyle = alpha(trim.startsWith('#') ? trim : '#4aa8e8', 0.85); c.lineCap = 'round'; c.stroke();
    }
    // cloud cloak from Hóa Thần: an outer layer behind the body
    if (R >= 4) { c.beginPath(); c.moveTo(-26, -82); c.quadraticCurveTo(-44, -30, -40, 2); c.lineTo(40, 2); c.quadraticCurveTo(44, -30, 26, -82); c.closePath();
      fillStroke(grad(0, -82, 0, 2, shade(robeHex, -0.05), shade(robeHex, -0.25)), 1.6);
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-24 + i * 24, -14, 7, Math.PI, 0); c.lineWidth = 1.4; c.strokeStyle = alpha(trim.startsWith('#') ? trim : '#4aa8e8', 0.7); c.stroke(); } }
    // skirt (translucent hem from Luyện Hư)
    c.save(); if (R >= 5) c.globalAlpha = 0.85;
    poly([-20, -46, 20, -46, 32, 2, -32, 2]); fillStroke(grad(0, -46, 0, 2, robeHex, shade(robeHex, -0.22)), 1.6);
    c.restore();
    line(-30, -2, 30, -2, 3.5, trim);
    ell(-11, 3, 10, 4.5); fillStroke('#3b2a1e', 1.2); ell(11, 3, 10, 4.5); fillStroke('#3b2a1e', 1.2);
    // torso, crossed collar, sash
    poly([-17, -84, 17, -84, 21, -44, -21, -44]); fillStroke(grad(0, -84, 0, -44, shade(robeHex, 0.08), robeHex), 1.6);
    line(-10, -84, 6, -60, 3, trim); line(10, -84, -5, -60, 3, trim);
    c.fillStyle = trim; c.fillRect(-21, -54, 42, 7);
    if (R >= 1) { ell(0, -50, 5, 5); fillStroke('#7fd18b', 1.2); line(0, -45, 0, -36, 1.5, '#5a8a5a'); }
    if (R >= 2) { ell(-4, -70, 4, 4); c.fillStyle = '#ffcf4a'; c.fill(); ell(-4, -70, 9, 9); c.fillStyle = 'rgba(255,207,74,0.3)'; c.fill(); }
    if (R >= 8) { c.lineWidth = 2; c.strokeStyle = '#b48cff'; c.beginPath(); c.moveTo(12, -80); c.lineTo(4, -66); c.lineTo(12, -64); c.lineTo(2, -48); c.stroke(); }
    // back arm with the weapon
    const armA = pose === 'attack' ? -1.3 : pose === 'guard' ? -0.6 : -0.3;
    c.save(); c.translate(-13, -78); c.rotate(armA);
    poly([-5, 0, 5, 0, 6, 34, -6, 34]); fillStroke(shade(robeHex, -0.1), 1.5);
    ell(0, 37, 5, 5); fillStroke(skin, 1);
    c.translate(0, 37); weapon(o.school, o.wcol || '#c8d0e0', t, pose);
    c.restore();
    // nascent soul from Nguyên Anh: a tiny glowing figure over the shoulder
    if (R >= 3) { const ny = -150 + Math.sin(t * 3) * 3; ell(30, ny, 6, 6); c.fillStyle = 'rgba(255,240,190,0.9)'; c.fill(); ell(30, ny + 10, 5, 7); c.fill(); ell(30, ny + 4, 13, 16); c.fillStyle = 'rgba(255,230,150,0.25)'; c.fill(); }
    // back hair
    c.beginPath(); c.moveTo(-26, -122); c.quadraticCurveTo(-34, -80, -20, -66); c.lineTo(24, -66); c.quadraticCurveTo(34, -84, 26, -122); c.closePath(); fillStroke(hairCol, 1.2);
    // big chibi head
    ell(0, -112, 25, 26); fillStroke(grad(0, -138, 0, -86, '#fff4ea', skin), 1.6);
    // topknot + pin, or a jade crown from Đại Thừa
    ell(2, -144, 10, 8); fillStroke(hairCol, 1.2);
    if (R >= 7) { poly([-12, -146, -8, -160, -2, -150, 4, -164, 10, -150, 14, -158, 16, -144]); fillStroke('#9fe0c0', 1.2); }
    else line(-10, -145, 16, -148, 2.4, '#d8b050');
    // bangs
    c.beginPath(); c.moveTo(-26, -112); c.quadraticCurveTo(-28, -142, 0, -142); c.quadraticCurveTo(28, -142, 26, -112);
    c.quadraticCurveTo(18, -126, 10, -118); c.quadraticCurveTo(4, -130, -4, -119); c.quadraticCurveTo(-12, -130, -18, -118); c.quadraticCurveTo(-22, -124, -26, -112); c.closePath();
    fillStroke(o.dark ? '#0a0a12' : '#3a2826', 1.1);
    // face: big anime eyes looking left, brows, blush, mouth
    if (o.dark) { line(-15, -106, -4, -103, 3, '#ff2a4a'); line(4, -103, 13, -106, 3, '#ff2a4a'); }
    else {
      line(-16, -116, -6, -117, 1.6, '#3b2a1e'); line(4, -117, 13, -116, 1.6, '#3b2a1e');
      for (const ex of [-11, 8]) {
        ell(ex, -105, 4.6, 6.2); c.fillStyle = '#ffffff'; c.fill();
        ell(ex - 0.8, -104.5, 3.6, 5.2); c.fillStyle = grad(0, -110, 0, -99, '#3b2a1e', shade(trim.startsWith('#') ? trim : '#4aa8e8', -0.3)); c.fill();
        ell(ex - 1.8, -107, 1.4, 1.6); c.fillStyle = '#fff'; c.fill();
      }
      ell(-15, -96, 4.5, 2); c.fillStyle = 'rgba(232,120,120,0.35)'; c.fill(); ell(12, -96, 4.5, 2); c.fill();
      c.beginPath(); c.moveTo(-4, -93); c.quadraticCurveTo(-1, -91, 2, -93); c.lineWidth = 1.4; c.strokeStyle = '#a0504a'; c.stroke();
    }
    // front arm
    c.save(); c.translate(12, -78); c.rotate(pose === 'attack' ? -0.9 : 0.2);
    poly([-5, 0, 5, 0, 6, 32, -6, 32]); fillStroke(robeHex, 1.5); ell(0, 35, 4.5, 4.5); fillStroke(skin, 1);
    c.restore();
    c.restore();
  }
  function lawRing(x, y, r, fill, col, t) {
    c.save(); c.translate(x, y); c.scale(1, 0.32);
    c.lineWidth = 2; c.strokeStyle = alpha('#ffffff', 0.35);
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
    c.beginPath(); c.arc(0, 0, r * 0.72, 0, TAU); c.stroke();
    // runes: short tick marks turning around the ring
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU + t * 0.6;
      line(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, Math.cos(a) * r * 0.94, Math.sin(a) * r * 0.94, 3, alpha('#ffffff', 0.4));
    }
    if (fill > 0) {
      c.lineWidth = 7; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = fill >= 1 ? 18 : 6;
      c.beginPath(); c.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, fill)); c.stroke();
    }
    c.restore();
  }
  // weapons by school, drawn at the hand, pointing up-left
  function weapon(school, col, t, pose) {
    c.save(); c.rotate(pose === 'attack' ? -2.2 : -2.6);
    const metal = grad(0, 0, 0, 80, '#f4f8ff', col);
    switch (school) {
      case 'kiem': line(0, -10, 0, 8, 5, '#5a3a2a'); line(-10, 8, 10, 8, 4, '#d8b050'); poly([-3, 8, 3, 8, 2, 84, 0, 92, -2, 84]); fillStroke(metal, 1.2); break;
      case 'dao': line(0, -10, 0, 8, 5, '#5a3a2a'); ell(0, 8, 8, 3); fillStroke('#d8b050', 1); c.beginPath(); c.moveTo(-3, 10); c.lineTo(-4, 76); c.quadraticCurveTo(8, 84, 12, 60); c.lineTo(5, 10); c.closePath(); fillStroke(metal, 1.2); break;
      case 'thuong': line(0, -40, 0, 70, 4, '#6a4a2a'); poly([-5, 70, 5, 70, 0, 100]); fillStroke(metal, 1.2); line(-6, 68, 6, 68, 3, '#c03030'); line(0, 68, -6, 80, 2, '#c03030'); break;
      case 'cung': c.beginPath(); c.arc(-30, 30, 50, -0.9, 0.9); c.lineWidth = 5; c.strokeStyle = '#7a4a2a'; c.stroke(); line(-30 + 50 * Math.cos(-0.9), 30 + 50 * Math.sin(-0.9), -30 + 50 * Math.cos(0.9), 30 + 50 * Math.sin(0.9), 1, '#f0f0f0'); break;
      case 'quyen': ell(0, 6, 11, 10); fillStroke(metal, 1.5); for (let i = -1; i <= 1; i++) { poly([i * 6 - 2, 14, i * 6 + 2, 14, i * 6, 22]); fillStroke('#d8d8e8', 1); } break;
      case 'phien': for (let i = 0; i < 9; i++) { const a = -0.8 + i * 0.2; line(0, 0, Math.sin(a) * 50, Math.cos(a) * 50, 2, '#5a3a2a'); }
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 52, Math.PI / 2 - 0.8, Math.PI / 2 + 0.8); c.closePath(); fillStroke(alpha('#ffffff', 0.7), 1.5);
        c.beginPath(); c.arc(0, 0, 52, Math.PI / 2 - 0.8, Math.PI / 2 + 0.8); c.lineWidth = 4; c.strokeStyle = col; c.stroke(); break;
      case 'cam': c.save(); c.rotate(1.3); poly([-10, -30, 10, -30, 12, 50, -12, 50]); fillStroke('#7a4a2a', 1.5); for (let i = -2; i <= 2; i++) line(i * 3.5, -28, i * 3.5, 48, 0.8, '#f0e8c8'); c.restore(); break;
      case 'phu': for (let i = 0; i < 3; i++) { c.save(); c.rotate(-0.3 + i * 0.3); c.fillStyle = '#f4e08a'; c.fillRect(-7, 14, 14, 34); line(0, 18, 0, 44, 2, '#c02020'); line(-4, 26, 4, 30, 1.5, '#c02020'); c.restore(); } break;
      case 'tran': line(0, -20, 0, 70, 3, '#5a3a2a'); poly([0, 70, 34, 64, 30, 40, 0, 44]); fillStroke(col, 1.5); line(8, 52, 24, 54, 2, '#fff'); break;
      case 'am': for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.33; line(0, 0, Math.sin(a) * 40, Math.cos(a) * 40, 2, '#d8e0f0'); } ell(0, 0, 4, 4); fillStroke('#3a3a4a', 1); break;
      default: line(0, 0, 0, 60, 4, '#7a5a3a');
    }
    c.restore();
  }

  // ---- Enemy builders --------------------------------------------------------------------------
  // size ~ 1 means about 120 px tall; drawn facing right (toward the cultivator)
  function quad(o, t) {
    const [a, b] = o.colors, step = Math.sin(t * 4) * 3;
    const bw = o.bw || 60, bh = o.bh || 26, leg = o.leg || 34;
    // tail
    if (o.tail) {
      c.beginPath(); c.moveTo(-bw * 0.9, -leg - bh * 0.3);
      const tl = o.tail === 'long' ? 70 : o.tail === 'bushy' ? 46 : 38;
      c.quadraticCurveTo(-bw - tl * 0.6, -leg - bh - 20 + step, -bw - tl, -leg - bh * 0.2);
      c.lineWidth = o.tail === 'bushy' ? 18 : o.tail === 'flame' ? 14 : 6; c.strokeStyle = o.tail === 'flame' ? '#ffb03a' : b; c.lineCap = 'round'; c.stroke();
    }
    // legs
    for (const [lx, ph] of [[-bw * 0.6, 0], [-bw * 0.35, 1], [bw * 0.45, 1], [bw * 0.7, 0]]) {
      const sw = ph ? step : -step;
      poly([lx - 6, -leg, lx + 6, -leg, lx + 5 + sw, 0, lx - 5 + sw, 0]); fillStroke(shade(a, -0.15), 1.8);
      if (o.claws) { line(lx + sw, 0, lx + sw + 8, 2, 2, '#f0f0f0'); }
    }
    // body
    ell(0, -leg - bh * 0.4, bw, bh); fillStroke(grad(0, -leg - bh * 1.4, 0, -leg + bh, shade(a, 0.15), shade(a, -0.2)), 2.2);
    if (o.spots) for (let i = 0; i < 6; i++) { ell(-bw * 0.6 + i * bw * 0.25, -leg - bh * 0.5 + (i % 2) * 8, 5, 4); c.fillStyle = b; c.fill(); }
    if (o.stripes) for (let i = 0; i < 4; i++) line(-bw * 0.4 + i * 18, -leg - bh * 1.1, -bw * 0.5 + i * 18, -leg + bh * 0.1, 3, b);
    if (o.shell) { c.beginPath(); c.ellipse(0, -leg - bh * 0.6, bw * 0.95, bh * 1.4, 0, Math.PI, TAU); fillStroke(grad(0, -leg - bh * 2, 0, -leg, shade(b, 0.2), b), 2.2);
      for (let i = -2; i <= 2; i++) { poly([i * 20 - 9, -leg - bh * 1.1, i * 20 + 9, -leg - bh * 1.1, i * 20 + 12, -leg - bh * 0.4, i * 20 - 12, -leg - bh * 0.4]); fillStroke(alpha('#ffffff', 0.1), 1.2); } }
    if (o.mane) { for (let i = 0; i < 9; i++) { const ang = -1.4 + i * 0.32; poly([bw * 0.8, -leg - bh, bw * 0.8 + Math.cos(ang) * 46, -leg - bh + Math.sin(ang) * 46, bw * 0.8 + Math.cos(ang + 0.2) * 30, -leg - bh + Math.sin(ang + 0.2) * 30]); fillStroke(b, 1.2); } }
    if (o.wings) { poly([-10, -leg - bh, -70, -leg - bh - 80, -20, -leg - bh - 50, 20, -leg - bh - 90, 20, -leg - bh]); fillStroke(alpha(b, 0.8), 1.8); }
    // head
    const hx = bw * 0.95, hy = -leg - bh * (o.neck ? 1.6 : 0.9), hs = o.head || 20;
    if (o.neck) { poly([bw * 0.6, -leg - bh, bw * 0.8, -leg - bh * 0.2, hx + 4, hy + 8, hx - 8, hy - 6]); fillStroke(a, 1.8); }
    ell(hx, hy, hs * 1.1, hs * 0.85); fillStroke(shade(a, 0.08), 2);
    // snout
    poly([hx + hs * 0.6, hy - hs * 0.3, hx + hs * 1.9, hy + hs * 0.1, hx + hs * 1.7, hy + hs * 0.6, hx + hs * 0.5, hy + hs * 0.7]); fillStroke(shade(a, 0.12), 1.8);
    if (o.fangs) { poly([hx + hs * 1.4, hy + hs * 0.55, hx + hs * 1.5, hy + hs * 1.0, hx + hs * 1.6, hy + hs * 0.55]); fillStroke('#fff', 1); }
    // ears / horns
    if (o.ears === 'point') { poly([hx - hs * 0.6, hy - hs * 0.5, hx - hs * 0.2, hy - hs * 1.7, hx + hs * 0.2, hy - hs * 0.6]); fillStroke(shade(a, -0.1), 1.6); }
    if (o.ears === 'round') { ell(hx - hs * 0.3, hy - hs * 0.9, hs * 0.35, hs * 0.35); fillStroke(shade(a, -0.1), 1.6); }
    if (o.horns) { for (const k of [-1, 1]) { c.beginPath(); c.moveTo(hx - hs * 0.2 + k * 6, hy - hs * 0.6); c.quadraticCurveTo(hx - hs * 0.8, hy - hs * 2.2, hx - hs * 1.6 + k * 8, hy - hs * 2); c.lineWidth = 5; c.strokeStyle = o.hornCol || '#e8dcc0'; c.stroke(); } }
    if (o.crown) { poly([hx - 14, hy - hs * 0.8, hx - 10, hy - hs * 1.6, hx - 3, hy - hs, hx + 2, hy - hs * 1.8, hx + 8, hy - hs, hx + 14, hy - hs * 1.5, hx + 14, hy - hs * 0.8]); fillStroke('#e8c04a', 1.5); }
    eye(hx + hs * 0.4, hy - hs * 0.2, hs * 0.22, o.eye || '#ffe86a');
  }
  function biped(o, t) {
    const [a, b] = o.colors, sway = Math.sin(t * 2.5) * 3, h = o.h || 1;
    c.save(); c.scale(h, h);
    const hunch = o.hunch || 0;
    if (o.hair) { const hy0 = -138; c.beginPath(); c.moveTo(-22, hy0 - 6); c.quadraticCurveTo(0, hy0 - 36, 22, hy0 - 6); c.quadraticCurveTo(30, hy0 + 50, 16, hy0 + 76); c.lineTo(-18, hy0 + 76); c.quadraticCurveTo(-30, hy0 + 50, -22, hy0 - 6); c.closePath(); fillStroke(o.hair, 1.5); }
    // legs
    if (!o.float) { poly([-20, -50, -6, -50, -8 - sway, 0, -24 - sway, 0]); fillStroke(shade(a, -0.2), 1.8); poly([6, -50, 20, -50, 24 + sway, 0, 8 + sway, 0]); fillStroke(shade(a, -0.2), 1.8); }
    else { c.beginPath(); c.moveTo(-26, -50); c.quadraticCurveTo(-10, -10 + sway, 0, 6); c.quadraticCurveTo(10, -10 - sway, 26, -50); c.closePath(); fillStroke(alpha(a, 0.7), 1.5); }
    if (o.robe) { poly([-30, -110, 30, -110, 40 + sway, -10, -40 + sway, -10]); fillStroke(grad(0, -110, 0, -10, a, shade(a, -0.3)), 2); line(-38, -14, 38, -14, 3, b); }
    // torso
    c.save(); c.rotate(hunch);
    poly([-26, -118, 26, -118, 22, -48, -22, -48]); fillStroke(grad(0, -118, 0, -48, shade(a, 0.1), shade(a, -0.15)), 2.2);
    if (o.armor) { poly([-28, -118, 28, -118, 24, -86, -24, -86]); fillStroke(b, 1.8); line(0, -118, 0, -86, 2, shade(b, -0.3)); }
    if (o.ribs) for (let i = 0; i < 4; i++) line(-14, -108 + i * 12, 14, -108 + i * 12, 2.5, b);
    if (o.wings) for (const k of [-1, 1]) { poly([k * 20, -110, k * 90, -150 - sway, k * 70, -100, k * 96, -84, k * 24, -80]); fillStroke(alpha(b, 0.85), 1.8); }
    // arms
    const al = o.longArms ? 80 : 54;
    for (const k of [-1, 1]) { c.save(); c.translate(k * 26, -112); c.rotate(k * (0.35 + sway * 0.02));
      poly([-7, 0, 7, 0, 6, al, -6, al]); fillStroke(shade(a, -0.05), 1.8);
      if (o.claws) for (let i = -1; i <= 1; i++) line(i * 4, al, i * 6, al + 12, 2.2, '#f0f0f0'); else { ell(0, al + 4, 7, 7); fillStroke(shade(a, 0.1), 1.4); }
      c.restore(); }
    if (o.staff) { line(44, -150, 30, 0, 4, '#5a3a2a'); ell(44, -156, 9, 9); fillStroke(b, 1.5); ell(44, -156, 16, 16); c.fillStyle = alpha(b, 0.3); c.fill(); }
    if (o.blade) { line(40, -60, 70, -150, 5, '#d0d8e8'); line(34, -64, 48, -58, 4, '#d8b050'); }
    // head
    const hy = -138;
    if (o.headShape === 'skull') { ell(0, hy, 18, 20); fillStroke('#efe6d2', 2); ell(-6, hy, 5, 6); c.fillStyle = '#1a1010'; c.fill(); ell(6, hy, 5, 6); c.fill(); line(-6, hy + 13, 6, hy + 13, 2, '#1a1010'); }
    else if (o.headShape === 'helm') { ell(0, hy, 19, 20); fillStroke(b, 2); poly([-19, hy, 19, hy, 15, hy + 6, -15, hy + 6]); c.fillStyle = '#10101a'; c.fill(); line(-12, hy + 3, 12, hy + 3, 2, '#ff5a4a'); poly([-4, hy - 20, 4, hy - 20, 0, hy - 42]); fillStroke(b, 1.4); }
    else if (o.headShape === 'hood') { c.beginPath(); c.moveTo(-24, hy + 18); c.quadraticCurveTo(-24, hy - 34, 0, hy - 32); c.quadraticCurveTo(24, hy - 34, 24, hy + 18); c.closePath(); fillStroke(a, 2); ell(0, hy + 2, 13, 15); c.fillStyle = '#0a0810'; c.fill(); eye(-5, hy, 3, b); eye(6, hy, 3, b); }
    else if (o.headShape === 'fish') { poly([-18, hy + 14, -14, hy - 16, 22, hy - 4, 26, hy + 10]); fillStroke(shade(a, 0.1), 2); poly([-14, hy - 16, -2, hy - 34, 8, hy - 12]); fillStroke(b, 1.4); eye(12, hy - 2, 5); }
    else if (o.headShape === 'ape') { ell(0, hy, 22, 20); fillStroke(shade(a, -0.1), 2); ell(4, hy + 6, 14, 10); fillStroke(shade(a, 0.35), 1.4); eye(-6, hy - 6, 4); eye(10, hy - 6, 4); }
    else { ell(0, hy, 18, 20); fillStroke(o.skin || shade(a, 0.3), 2); eye(-6, hy - 2, 3.5, o.eye || '#ff4a4a'); eye(7, hy - 2, 3.5, o.eye || '#ff4a4a'); }
    if (o.horns) for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 10, hy - 14); c.quadraticCurveTo(k * 26, hy - 40, k * 14, hy - 56); c.lineWidth = 5; c.strokeStyle = o.hornCol || '#e8dcc0'; c.stroke(); }
    if (o.crown) { poly([-16, hy - 16, -12, hy - 34, -4, hy - 22, 0, hy - 38, 4, hy - 22, 12, hy - 34, 16, hy - 16]); fillStroke('#e8c04a', 1.5); }
    if (o.halo) { c.beginPath(); c.arc(0, hy - 6, 34, 0, TAU); c.lineWidth = 3; c.strokeStyle = alpha('#fff2a8', 0.7); c.stroke(); }
    c.restore();
    c.restore();
  }
  function serpent(o, t) {
    const [a, b] = o.colors, heads = o.heads || 1, n = 14;
    const pts = [];
    for (let i = 0; i < n; i++) { const k = i / (n - 1); pts.push([-90 + k * 150, -30 - Math.sin(k * 5 + t * 2) * 18 - k * (o.rise || 70)]); }
    for (let i = 0; i < n; i++) { const [x, y] = pts[i], w = (o.thick || 18) * (0.5 + i / n); ell(x, y, w, w * 0.9); fillStroke(grad(x, y - w, x, y + w, shade(a, 0.15), shade(a, -0.25)), 1.4); if (i % 2) { ell(x, y + w * 0.3, w * 0.6, w * 0.3); c.fillStyle = alpha(b, 0.6); c.fill(); } }
    if (o.wings) { const [x, y] = pts[8]; poly([x, y, x - 50, y - 110, x + 10, y - 70, x + 50, y - 120, x + 30, y]); fillStroke(alpha(b, 0.8), 1.8); }
    if (o.fins) for (let i = 3; i < n; i += 3) { const [x, y] = pts[i]; poly([x - 8, y - 14, x, y - 34, x + 8, y - 14]); fillStroke(b, 1.2); }
    const [hx, hy] = pts[n - 1];
    for (let h = 0; h < heads; h++) {
      const ang = heads === 1 ? 0 : -0.9 + h * (1.8 / (heads - 1));
      const nx = hx + Math.sin(ang) * (heads > 1 ? 60 : 0), ny = hy - Math.cos(ang) * (heads > 1 ? 50 : 0) + Math.sin(t * 3 + h) * 4;
      if (heads > 1) line(hx, hy, nx, ny, 12, a);
      const hs = o.headSize || 22;
      poly([nx - hs * 0.6, ny - hs * 0.7, nx + hs * 1.6, ny - hs * 0.2, nx + hs * 1.7, ny + hs * 0.4, nx - hs * 0.6, ny + hs * 0.6]); fillStroke(shade(o.headColors ? o.headColors[h % o.headColors.length] : a, 0.1), 2);
      eye(nx + hs * 0.5, ny - hs * 0.2, hs * 0.2, o.eye || '#ffe86a');
      if (o.horns) { line(nx - hs * 0.2, ny - hs * 0.6, nx - hs * 1.1, ny - hs * 1.7, 4, o.hornCol || '#e8dcc0'); }
      if (o.whisker) { c.beginPath(); c.moveTo(nx + hs * 1.5, ny + hs * 0.2); c.quadraticCurveTo(nx + hs * 2.4, ny + hs, nx + hs * 2.8, ny + hs * 0.4); c.lineWidth = 2; c.strokeStyle = b; c.stroke(); }
    }
  }
  function bird(o, t) {
    const [a, b] = o.colors, flap = Math.sin(t * 6) * 0.4;
    c.save(); c.translate(0, -90);
    for (const k of [-1, 1]) { c.save(); c.scale(1, 1); c.rotate(k === -1 ? -0.3 - flap : 0.3 + flap * 0.2);
      poly([0, 0, -110 * (o.span || 1), -50, -90 * (o.span || 1), -10, -120 * (o.span || 1), 10, -60, 20]); fillStroke(grad(-100, -40, 0, 20, k < 0 ? b : shade(b, -0.2), a), 1.8); c.restore(); }
    // tail
    for (let i = 0; i < (o.tailN || 3); i++) { const ang = 2.6 + i * 0.25; c.beginPath(); c.moveTo(-20, 10); c.quadraticCurveTo(-60, 30 + i * 10, -20 + Math.cos(ang) * 110, 10 + Math.sin(ang) * 80); c.lineWidth = o.flame ? 10 : 6; c.strokeStyle = i % 2 ? b : a; c.stroke(); }
    ell(0, 0, 40, 28); fillStroke(grad(0, -28, 0, 28, shade(a, 0.2), shade(a, -0.2)), 2.2);
    ell(36, -22, 18, 16); fillStroke(shade(a, 0.1), 2);
    poly([50, -26, 76, -18, 50, -12]); fillStroke('#f0c040', 1.5);
    eye(42, -26, 4, o.eye || '#ffe86a');
    if (o.crest) for (let i = 0; i < 3; i++) line(30, -36, 18 + i * 6, -60 - i * 4, 3, b);
    if (o.flame) for (let i = 0; i < 5; i++) { ell(-30 + i * 14, -30 - Math.abs(Math.sin(t * 5 + i)) * 16, 6, 12); c.fillStyle = 'rgba(255,200,80,0.6)'; c.fill(); }
    if (o.bolt) { c.lineWidth = 3; c.strokeStyle = '#fff6a0'; c.beginPath(); c.moveTo(-10, -40); c.lineTo(0, -20); c.lineTo(-8, -18); c.lineTo(4, 4); c.stroke(); }
    c.restore();
  }
  function blob(o, t) {
    const [a, b] = o.colors, p = Math.sin(t * 3) * 3;
    switch (o.form) {
      case 'toad':
        ell(0, -34, 52, 34 + p * 0.5); fillStroke(grad(0, -68, 0, 0, shade(a, 0.2), shade(a, -0.25)), 2.2);
        for (let i = 0; i < 5; i++) { ell(-26 + i * 13, -48 + (i % 2) * 8, 5, 4); c.fillStyle = b; c.fill(); }
        poly([-48, -6, -64, 0, -40, 0]); fillStroke(shade(a, -0.1), 1.5); poly([40, -6, 64, 0, 44, 0]); fillStroke(shade(a, -0.1), 1.5);
        eye(16, -64, 10); eye(36, -60, 9); line(20, -30, 48, -34, 2.5, '#2a1a1a'); break;
      case 'ghost':
        c.beginPath(); c.moveTo(-36, -20); c.quadraticCurveTo(-40, -130, 0, -134); c.quadraticCurveTo(40, -130, 36, -20);
        for (let i = 0; i < 5; i++) c.quadraticCurveTo(36 - i * 18 + 4, -4 + (i % 2 ? -10 : 10) + p, 36 - (i + 1) * 18, -20);
        c.closePath(); fillStroke(grad(0, -134, 0, 0, alpha(a, 0.95), alpha(a, 0.2)), 1.5);
        ell(-10, -96, 7, 10); c.fillStyle = '#10182a'; c.fill(); ell(14, -96, 7, 10); c.fill(); ell(2, -70, 6, 8); c.fill(); break;
      case 'wisp':
        for (let i = 0; i < 6; i++) { ell(Math.sin(t * 4 + i) * 10, -60 - i * 14, 30 - i * 4, 34 - i * 4); c.fillStyle = alpha(i % 2 ? a : b, 0.55); c.fill(); }
        ell(0, -64, 22, 24); fillStroke(rgrad(0, -64, 24, '#fff8d0', a), 1.5); eye(-7, -66, 4, '#fff'); eye(8, -66, 4, '#fff'); break;
      case 'eyeorb':
        for (let i = 0; i < 8; i++) { const ang = i / 8 * TAU + t; line(Math.cos(ang) * 50, -80 + Math.sin(ang) * 50, Math.cos(ang) * 90, -80 + Math.sin(ang) * 90, 6, b); }
        ell(0, -80, 56, 56); fillStroke(rgrad(0, -80, 56, shade(a, 0.4), a), 2.5);
        eye(0, -80, 28, '#ffd8f8', '#200818'); break;
      case 'plant':
        for (let i = 0; i < 6; i++) { const ang = -2.6 + i * 0.4; c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(Math.cos(ang) * 60, -40 + Math.sin(ang) * 40 + p, Math.cos(ang) * 90, -50 + Math.sin(ang) * 90); c.lineWidth = 7; c.strokeStyle = a; c.stroke(); }
        ell(0, -10, 40, 14); fillStroke(shade(a, -0.3), 2);
        ell(0, -100, 34, 30); fillStroke(b, 2); for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU; poly([Math.cos(ang) * 30, -100 + Math.sin(ang) * 26, Math.cos(ang + 0.3) * 54, -100 + Math.sin(ang + 0.3) * 46, Math.cos(ang + 0.6) * 30, -100 + Math.sin(ang + 0.6) * 26]); fillStroke(shade(b, 0.2), 1.5); }
        ell(0, -100, 14, 10); c.fillStyle = '#200810'; c.fill(); for (let i = -2; i <= 2; i++) { poly([i * 5 - 2, -94, i * 5 + 2, -94, i * 5, -86]); c.fillStyle = '#fff'; c.fill(); } break;
      case 'crystal':
        poly([-40, 0, -50, -60, -20, -130, 10, -150, 40, -110, 50, -40, 30, 0]); fillStroke(grad(-50, -150, 50, 0, shade(a, 0.4), b), 2.2);
        line(-20, -130, 0, 0, 1.5, alpha('#ffffff', 0.6)); line(10, -150, 20, 0, 1.5, alpha('#ffffff', 0.6));
        poly([-70, -60, -54, -100, -42, -60]); fillStroke(a, 1.5); poly([56, -70, 76, -110, 70, -60]); fillStroke(a, 1.5); eye(4, -96, 7, '#3ad8ff'); break;
      case 'shade':
        c.beginPath(); c.moveTo(-50, 0); c.quadraticCurveTo(-70, -80, -20, -140); c.quadraticCurveTo(0, -160, 20, -140); c.quadraticCurveTo(70, -80, 50, 0); c.quadraticCurveTo(0, -20 + p, -50, 0); c.closePath();
        fillStroke(grad(0, -160, 0, 0, a, alpha(a, 0.3)), 1.5);
        for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-30 + i * 20, -60); c.quadraticCurveTo(-60 + i * 30, -20 + p, -40 + i * 26, 10); c.lineWidth = 3; c.strokeStyle = alpha(b, 0.5); c.stroke(); }
        eye(-10, -112, 5, b, '#fff'); eye(12, -112, 5, b, '#fff'); break;
      case 'cloud':
        for (let i = 0; i < 5; i++) { ell(-50 + i * 25, -70 + (i % 2) * 12 + p, 40, 32); fillStroke(shade(a, 0.1 * i), 1.5); }
        eye(-14, -74, 9, b); eye(18, -74, 9, b);
        for (let i = 0; i < 3; i++) { c.lineWidth = 3; c.strokeStyle = b; c.beginPath(); c.moveTo(-30 + i * 30, -40); c.lineTo(-24 + i * 30, -20); c.lineTo(-32 + i * 30, -18); c.lineTo(-26 + i * 30, 0); c.stroke(); } break;
      case 'spirit':
        c.beginPath(); c.moveTo(0, -150); for (let i = 0; i < 10; i++) c.lineTo((i % 2 ? 1 : -1) * (14 + i * 3), -150 + i * 15); c.lineTo(0, 0); c.closePath();
        fillStroke(grad(0, -150, 0, 0, '#ffffff', a), 1.8); ell(0, -110, 26, 26); c.fillStyle = alpha(b, 0.4); c.fill(); eye(-8, -112, 4, b, '#fff'); eye(8, -112, 4, b, '#fff'); break;
    }
  }
  function crawler(o, t) {
    const [a, b] = o.colors, w = Math.sin(t * 8) * 4;
    if (o.form === 'worm') {
      for (let i = 0; i < 9; i++) { const x = -90 + i * 20, y = -20 - Math.sin(i * 0.7 + t * 2) * 14 - i * 6; ell(x, y, 22 - i * 0.5, 20); fillStroke(i % 2 ? a : shade(a, -0.15), 1.6); }
      ell(84, -78, 30, 30); fillStroke(b, 2); for (let i = 0; i < 8; i++) { const ang = i / 8 * TAU; poly([84 + Math.cos(ang) * 14, -78 + Math.sin(ang) * 14, 84 + Math.cos(ang + 0.2) * 26, -78 + Math.sin(ang + 0.2) * 26, 84 + Math.cos(ang + 0.4) * 14, -78 + Math.sin(ang + 0.4) * 14]); c.fillStyle = '#fff'; c.fill(); }
      return;
    }
    // legs
    const n = o.legs || 6;
    for (let i = 0; i < n / 2; i++) { const x = -40 + i * 30; line(x, -30, x - 16, -4 + (i % 2 ? w : -w), 4, b); line(x, -30, x + 14, 0 + (i % 2 ? -w : w), 4, b); }
    if (o.form === 'scorpion') {
      for (let i = 0; i < 5; i++) { const ang = -0.4 - i * 0.45; ell(-60 + Math.cos(ang) * (i * 14), -40 + Math.sin(ang) * (i * 22) - i * 10, 12 - i, 10 - i); fillStroke(shade(a, -0.05 * i), 1.5); }
      poly([-64, -130, -40, -150, -50, -122]); fillStroke('#f0e0c0', 1.5);
      for (const k of [-1, 1]) { line(40, -30, 76, -48 + k * 14, 6, a); poly([76, -48 + k * 14, 102, -62 + k * 20, 96, -44 + k * 10]); fillStroke(shade(a, 0.1), 1.6); }
    }
    ell(0, -36, 56, 24); fillStroke(grad(0, -60, 0, -12, shade(a, 0.25), shade(a, -0.2)), 2.2);
    if (o.form === 'beetle') { c.beginPath(); c.ellipse(-4, -40, 58, 34, 0, Math.PI, TAU); fillStroke(grad(0, -74, 0, -40, shade(b, 0.3), b), 2); line(-4, -74, -4, -40, 2, INK); poly([44, -48, 74, -100, 58, -44]); fillStroke(a, 1.6); }
    ell(54, -38, 18, 16); fillStroke(shade(a, 0.1), 2); eye(62, -42, 5, o.eye || '#ffe86a');
  }
  function fish(o, t) {
    const [a, b] = o.colors, f = Math.sin(t * 5) * 8;
    c.save(); c.translate(0, -80);
    poly([-70, 0, -110, -30 + f, -104, 0, -110, 30 + f]); fillStroke(b, 1.8);
    ell(0, 0, 76, 38); fillStroke(grad(0, -38, 0, 38, shade(a, 0.3), shade(a, -0.2)), 2.2);
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-30 + i * 22, 0, 16, -1, 1); c.lineWidth = 1.5; c.strokeStyle = alpha('#ffffff', 0.4); c.stroke(); }
    poly([-10, -36, 20, -70, 30, -34]); fillStroke(b, 1.6); poly([0, 34, 20, 58, 28, 32]); fillStroke(b, 1.6);
    eye(46, -8, 8, o.eye || '#ffe86a');
    if (o.whisker) { c.beginPath(); c.moveTo(70, 8); c.quadraticCurveTo(100, 30, 96, 50); c.lineWidth = 2; c.strokeStyle = b; c.stroke(); }
    if (o.stars) for (let i = 0; i < 5; i++) { ell(-40 + i * 20, -12 + (i % 2) * 18, 2.5, 2.5); c.fillStyle = '#fff'; c.fill(); }
    c.restore();
  }

  // shape name → builder + options (each one its own silhouette)
  const SHAPES = {
    wolf: (o, t) => quad({ ...o, ears: 'point', tail: 'bushy', fangs: 1, bw: 58, leg: 34 }, t),
    toad: (o, t) => blob({ ...o, form: 'toad' }, t),
    ape: (o, t) => biped({ ...o, headShape: 'ape', longArms: 1, hunch: 0.25, claws: 1 }, t),
    cat: (o, t) => quad({ ...o, ears: 'point', tail: 'long', spots: 1, bw: 64, bh: 20, leg: 30, head: 18, claws: 1, eye: '#ff3a2a' }, t),
    wolfking: (o, t) => quad({ ...o, ears: 'point', tail: 'bushy', fangs: 1, mane: 1, crown: 1, bw: 82, bh: 36, leg: 46, head: 28, eye: '#ff4a6a' }, t),
    serpent: (o, t) => serpent({ ...o, thick: 14, rise: 60, fins: 0 }, t),
    turtle: (o, t) => quad({ ...o, shell: 1, bw: 62, bh: 22, leg: 18, head: 16, tail: 'short' }, t),
    fishman: (o, t) => biped({ ...o, headShape: 'fish', blade: 1 }, t),
    squid: (o, t) => { const [a, b] = o.colors; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-30 + i * 9, -50); c.quadraticCurveTo(-60 + i * 18, -10 + Math.sin(t * 3 + i) * 12, -50 + i * 15, 6); c.lineWidth = 8; c.strokeStyle = shade(a, -0.1); c.stroke(); }
      c.beginPath(); c.moveTo(-44, -50); c.quadraticCurveTo(-50, -170, 0, -180); c.quadraticCurveTo(50, -170, 44, -50); c.closePath(); fillStroke(grad(0, -180, 0, -50, shade(a, 0.25), a), 2.2); eye(-14, -80, 7); eye(14, -80, 7); eye(0, -104, 9, '#ff6aff'); },
    dragon: (o, t) => serpent({ ...o, thick: 22, rise: 110, fins: 1, horns: 1, whisker: 1, headSize: 30, eye: '#7af0ff' }, t),
    scorpion: (o, t) => crawler({ ...o, form: 'scorpion', legs: 6 }, t),
    golem: (o, t) => { const [a, b] = o.colors; for (const [x, y, w, h] of [[-30, -50, 30, 50], [10, -50, 30, 50], [-44, -130, 88, 80], [-70, -128, 26, 70], [44, -128, 26, 70], [-24, -168, 48, 38]]) { c.beginPath(); c.rect(x, y, w, h); fillStroke(grad(x, y, x + w, y + h, shade(a, 0.2), shade(a, -0.25)), 2.2); }
      for (let i = 0; i < 4; i++) line(-40 + i * 24, -120, -30 + i * 20, -60, 2, alpha(b, 0.6)); eye(-8, -152, 5, '#ffb03a'); eye(10, -152, 5, '#ffb03a'); },
    bird: (o, t) => bird({ ...o, crest: 1 }, t),
    worm: (o, t) => crawler({ ...o, form: 'worm' }, t),
    titan: (o, t) => { const [a, b] = o.colors; c.save(); c.scale(1.3, 1.3); SHAPES.golem({ colors: [a, b] }, t); c.restore();
      for (let i = 0; i < 6; i++) { poly([-60 + i * 24, -220, -48 + i * 24, -250 - (i % 2) * 20, -36 + i * 24, -220]); fillStroke(b, 1.5); }
      ell(0, -150, 22, 22); c.fillStyle = alpha(b, 0.5); c.fill(); },
    ghost: (o, t) => blob({ ...o, form: 'ghost' }, t),
    zombie: (o, t) => biped({ ...o, hunch: 0.3, claws: 1, ribs: 1, skin: '#9ab094', eye: '#e8ff6a' }, t),
    plant: (o, t) => blob({ ...o, form: 'plant' }, t),
    bat: (o, t) => { const [a, b] = o.colors, f = Math.sin(t * 8) * 0.5; c.save(); c.translate(0, -110);
      for (const k of [-1, 1]) { c.save(); c.scale(k, 1); c.rotate(f * 0.3); poly([10, 0, 120, -50, 100, -10, 120, 20, 80, 10, 70, 40, 40, 14]); fillStroke(grad(0, -40, 120, 40, b, a), 1.8); c.restore(); }
      ell(0, 0, 26, 30); fillStroke(a, 2); poly([-16, -24, -10, -48, -4, -26]); fillStroke(a, 1.4); poly([16, -24, 10, -48, 4, -26]); fillStroke(a, 1.4); eye(-8, -6, 5, '#ff3a4a'); eye(8, -6, 5, '#ff3a4a'); c.restore(); },
    witch: (o, t) => biped({ ...o, robe: 1, float: 1, staff: 1, hair: '#e8e0ff', skin: '#c8c0e8', eye: '#9fffc0', crown: 1, h: 1.25 }, t),
    wisp: (o, t) => blob({ ...o, form: 'wisp' }, t),
    lizard: (o, t) => quad({ ...o, tail: 'long', bw: 70, bh: 18, leg: 20, head: 18, stripes: 1, claws: 1 }, t),
    demon: (o, t) => biped({ ...o, horns: 1, claws: 1, hornCol: '#2a0a0a', eye: '#ffde3a', skin: '#c04a2a', wings: 0 }, t),
    lion: (o, t) => quad({ ...o, mane: 1, tail: 'flame', bw: 70, bh: 30, leg: 40, head: 24, claws: 1 }, t),
    phoenix: (o, t) => { c.save(); c.scale(1.35, 1.35); bird({ ...o, flame: 1, crest: 1, tailN: 6, span: 1.2 }, t); c.restore(); },
    voidfish: (o, t) => fish({ ...o, stars: 1 }, t),
    crystal: (o, t) => blob({ ...o, form: 'crystal' }, t),
    shade: (o, t) => blob({ ...o, form: 'shade' }, t),
    beetle: (o, t) => crawler({ ...o, form: 'beetle', legs: 6 }, t),
    eyeorb: (o, t) => { c.save(); c.scale(1.3, 1.3); blob({ ...o, form: 'eyeorb' }, t); c.restore(); },
    zombie2: (o, t) => biped({ ...o, hunch: 0.15, longArms: 1, ribs: 1, skin: '#c88a8a', eye: '#ff2a2a', hair: '#2a0a10' }, t),
    bonedrake: (o, t) => quad({ ...o, wings: 1, neck: 1, horns: 1, bw: 50, bh: 20, leg: 30, head: 18, stripes: 1, eye: '#ff3a3a' }, t),
    cultist: (o, t) => biped({ ...o, robe: 1, headShape: 'hood', staff: 1 }, t),
    siren: (o, t) => { const [a, b] = o.colors; c.save(); c.translate(-10, 0); serpent({ colors: [a, b], thick: 12, rise: 40, heads: 0 }, t); c.restore(); biped({ colors: [a, b], float: 1, hair: '#1a0a10', skin: '#e8c0c8', eye: '#ff4a6a' }, t); },
    bloodlord: (o, t) => biped({ ...o, robe: 1, horns: 1, crown: 1, hair: '#e8e8e8', skin: '#e8d0d0', eye: '#ff0a2a', wings: 1, h: 1.3 }, t),
    dragonguard: (o, t) => biped({ ...o, armor: 1, headShape: 'helm', blade: 1 }, t),
    thunderbird: (o, t) => bird({ ...o, bolt: 1, span: 1.1, tailN: 4 }, t),
    koi: (o, t) => fish({ ...o, whisker: 1 }, t),
    dragonknight: (o, t) => biped({ ...o, armor: 1, headShape: 'helm', blade: 1, horns: 1, wings: 1, h: 1.15, hornCol: '#ffd24a' }, t),
    hydra: (o, t) => serpent({ ...o, heads: 5, thick: 24, rise: 70, horns: 1, headSize: 22, headColors: ['#d8a83a', '#3a8ad8', '#d84a3a', '#4ad87a', '#a85ad8'] }, t),
    lightningspirit: (o, t) => blob({ ...o, form: 'spirit' }, t),
    wraith: (o, t) => biped({ ...o, float: 1, robe: 1, headShape: 'skull', halo: 1 }, t),
    puppet: (o, t) => biped({ ...o, armor: 1, headShape: 'helm', staff: 0, blade: 1 }, t),
    cloudbeast: (o, t) => blob({ ...o, form: 'cloud' }, t),
    heavenlydemon: (o, t) => biped({ ...o, robe: 1, float: 1, horns: 1, halo: 1, hair: '#f0f0f8', skin: '#30304a', eye: '#fff2a8', wings: 1, h: 1.35 }, t),
    rival: (o, t) => biped({ ...o, robe: 1, blade: 1, hair: '#1a1018', skin: '#f0d8c4', eye: '#2a1a2a' }, t),
    tribulation: (o, t) => { const [a, b] = o.colors; for (let i = 0; i < 7; i++) { ell(-90 + i * 30, -150 + (i % 2) * 20, 50, 36); fillStroke(shade(a, 0.05 * i), 1.5); }
      eye(-20, -150, 12, b, '#fff'); eye(24, -150, 12, b, '#fff');
      for (let i = 0; i < 4; i++) { const x = -60 + i * 40 + Math.sin(t * 9 + i) * 6; c.lineWidth = 4; c.strokeStyle = b; c.beginPath(); c.moveTo(x, -116); c.lineTo(x + 10, -70); c.lineTo(x - 6, -66); c.lineTo(x + 6, -10); c.stroke(); } },
  };
  function enemy(def, x, y, s, t, flash) {
    c.save(); c.translate(x, y); c.scale(s, s);
    // ground shadow
    ell(0, 2, 70, 12); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fill();
    if (flash) c.filter = 'brightness(2.2)';
    (SHAPES[def.shape] || SHAPES.wolf)(def, t);
    c.filter = 'none';
    c.restore();
  }

  // ---- Companion portraits: half-length, drawn with soft gradients --------------------------------
  function portrait(p, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s, s);
    const breathe = Math.sin(t * 1.5) * 1.5, skin = '#fae2d2';
    // back hair
    c.beginPath(); c.moveTo(-62, -150); c.quadraticCurveTo(-90, 20, -70, 120); c.lineTo(70, 120); c.quadraticCurveTo(90, 20, 62, -150); c.closePath(); fillStroke(grad(0, -180, 0, 120, shade(p.hair, 0.15), shade(p.hair, -0.2)), 2);
    // shoulders and robe
    c.beginPath(); c.moveTo(-110, 140); c.quadraticCurveTo(-100, 40 + breathe, -36, 20 + breathe); c.lineTo(36, 20 + breathe); c.quadraticCurveTo(100, 40 + breathe, 110, 140); c.closePath();
    fillStroke(grad(0, 20, 0, 140, p.robe, shade(p.robe, -0.15)), 2.2);
    // crossed collar with trim
    c.beginPath(); c.moveTo(-36, 20 + breathe); c.lineTo(8, 100); c.lineWidth = 7; c.strokeStyle = p.trim; c.stroke();
    c.beginPath(); c.moveTo(36, 20 + breathe); c.lineTo(-6, 90); c.stroke();
    c.fillStyle = p.trim; c.fillRect(-60, 112, 120, 12);
    // neck
    poly([-12, -10, 12, -10, 14, 26, -14, 26]); fillStroke(skin, 1.5);
    // face
    c.beginPath(); c.moveTo(-40, -70); c.quadraticCurveTo(-42, -10, 0, 8); c.quadraticCurveTo(42, -10, 40, -70); c.quadraticCurveTo(40, -126, 0, -128); c.quadraticCurveTo(-40, -126, -40, -70); c.closePath();
    fillStroke(grad(0, -128, 0, 8, '#fff0e6', skin), 2);
    // eyes (anime: large, gradient iris, highlights), blinking
    const blink = (t % 5) > 4.85;
    for (const k of [-1, 1]) {
      const ex = k * 17, ey = -58;
      if (blink) { line(ex - 11, ey, ex + 11, ey, 2.5, '#2a1a2a'); continue; }
      c.beginPath(); c.ellipse(ex, ey, 11, 13, 0, 0, TAU); c.fillStyle = '#fff'; c.fill();
      c.beginPath(); c.ellipse(ex, ey + 1, 8, 11, 0, 0, TAU); c.fillStyle = grad(0, ey - 10, 0, ey + 12, shade(p.trim, -0.45), p.trim); c.fill();
      c.beginPath(); c.ellipse(ex, ey + 2, 4, 6, 0, 0, TAU); c.fillStyle = '#1a1020'; c.fill();
      c.beginPath(); c.ellipse(ex - 3, ey - 4, 3, 3.5, 0, 0, TAU); c.fillStyle = '#fff'; c.fill();
      c.beginPath(); c.ellipse(ex + 3, ey + 5, 1.5, 1.5, 0, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(ex - 13, ey - 10); c.quadraticCurveTo(ex, ey - 18, ex + 13, ey - 9); c.lineWidth = 3; c.strokeStyle = '#2a1a2a'; c.stroke();
      line(ex - 9 * k * -1, -80, ex + 6 * k, -82, 2, shade(p.hair, -0.1)); // brows
    }
    // blush, nose, lips
    ell(-26, -38, 9, 4); c.fillStyle = 'rgba(255,120,140,0.3)'; c.fill(); ell(26, -38, 9, 4); c.fill();
    line(0, -44, -2, -38, 1.5, 'rgba(160,90,80,0.6)');
    c.beginPath(); c.moveTo(-7, -24); c.quadraticCurveTo(0, -19, 7, -24); c.lineWidth = 2.2; c.strokeStyle = '#c0505a'; c.stroke();
    // bangs
    c.beginPath(); c.moveTo(-46, -64); c.quadraticCurveTo(-50, -140, 0, -142); c.quadraticCurveTo(50, -140, 46, -64);
    c.quadraticCurveTo(36, -96, 22, -88); c.quadraticCurveTo(14, -108, 2, -92); c.quadraticCurveTo(-10, -112, -20, -90); c.quadraticCurveTo(-34, -100, -46, -64); c.closePath();
    fillStroke(grad(0, -142, 0, -64, shade(p.hair, 0.25), p.hair), 2);
    // side locks
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 44, -80); c.quadraticCurveTo(k * 54, -20, k * 40 + Math.sin(t + k) * 3, 40); c.lineWidth = 12; c.strokeStyle = p.hair; c.lineCap = 'round'; c.stroke(); }
    // hair shine
    c.beginPath(); c.arc(0, -110, 30, 3.6, 5.8); c.lineWidth = 3; c.strokeStyle = alpha('#ffffff', 0.35); c.stroke();
    ornament(p.ornament, p.trim, t);
    c.restore();
  }
  function ornament(kind, col, t) {
    switch (kind) {
      case 'flower': for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ell(40 + Math.cos(a) * 8, -118 + Math.sin(a) * 8, 7, 5, a); fillStroke('#ffc8d8', 1); } ell(40, -118, 4, 4); c.fillStyle = '#ffd25a'; c.fill(); break;
      case 'pearl': for (let i = 0; i < 5; i++) { ell(-30 + i * 15, -132 + Math.abs(i - 2) * 3, 4, 4); fillStroke('#ffffff', 1); } break;
      case 'pin': line(30, -136, 64, -150, 3, '#d8b050'); ell(64, -150, 5, 5); fillStroke(col, 1); line(64, -150, 62, -130, 1.5, '#d8b050'); break;
      case 'foxears': for (const k of [-1, 1]) { poly([k * 24, -130, k * 50, -186, k * 54, -124]); fillStroke('#e8e0f0', 2); poly([k * 30, -134, k * 48, -172, k * 48, -132]); fillStroke('#ffb8d0', 1); } break;
      case 'feather': for (let i = 0; i < 3; i++) { c.save(); c.translate(44, -126); c.rotate(-0.6 + i * 0.4); ell(0, -22, 6, 22); fillStroke(i === 1 ? '#ffd25a' : '#ff6a2a', 1); c.restore(); } break;
      case 'moon': c.beginPath(); c.arc(0, -150, 16, 0.5, 5.8); c.arc(6, -152, 12, 5.6, 0.7, true); c.closePath(); fillStroke('#fff8d0', 1.5); break;
      case 'veil': c.beginPath(); c.moveTo(-40, -50); c.quadraticCurveTo(0, -30, 40, -50); c.lineTo(36, -4); c.quadraticCurveTo(0, 14, -36, -4); c.closePath(); fillStroke(alpha(col, 0.45), 1); break;
      case 'horns': for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 28, -128); c.quadraticCurveTo(k * 40, -170, k * 30, -190); c.quadraticCurveTo(k * 50, -170, k * 52, -150); c.lineWidth = 6; c.strokeStyle = '#7af0d0'; c.stroke(); } break;
      case 'halo': c.save(); c.translate(0, -150); c.scale(1, 0.3); c.beginPath(); c.arc(0, 0, 46, 0, TAU); c.lineWidth = 5; c.strokeStyle = alpha('#fff2a8', 0.8 + 0.2 * Math.sin(t * 2)); c.stroke(); c.restore(); break;
    }
  }


  // ---- Paper and brush (art bible §1, §2, §6) ---------------------------------------------------
  let grain = null;
  function paper(W, H, strength = 1) { // rice-paper grain + warm watercolour edge, cached once
    if (!grain) {
      grain = document.createElement('canvas'); grain.width = W; grain.height = H;
      const g2 = grain.getContext('2d');
      for (let i = 0; i < 9000; i++) { const x = hash(i) * W, y = hash(i + 9000) * H, a = 0.05 + hash(i + 18000) * 0.12;
        g2.fillStyle = `rgba(90,60,30,${a})`; g2.fillRect(x, y, 1 + hash(i + 3) * 1.5, 1 + hash(i + 5) * 1.5); }
      for (let i = 0; i < 260; i++) { const x = hash(i + 50) * W, y = hash(i + 70) * H, l = 6 + hash(i + 90) * 22, a = hash(i + 110) * 3;
        g2.strokeStyle = 'rgba(120,90,50,0.10)'; g2.lineWidth = 0.8; g2.beginPath(); g2.moveTo(x, y); g2.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g2.stroke(); }
      const v = g2.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.95);
      v.addColorStop(0, 'rgba(120,80,40,0)'); v.addColorStop(1, 'rgba(120,80,40,0.28)');
      g2.fillStyle = v; g2.fillRect(0, 0, W, H);
    }
    c.save(); c.globalAlpha = strength; c.drawImage(grain, 0, 0, W, H); c.restore();
  }
  // the ultimate's cut-in: one diagonal brush stroke across the screen in the Đạo colour
  function brushCut(W, H, col, k, name, font) {
    c.save();
    const a = Math.min(1, k * 4) * Math.min(1, (1.3 - k) * 3);
    c.globalAlpha = Math.max(0, a);
    const y = H * 0.42, sweep = Math.min(1, k * 3);
    c.translate(W / 2, y); c.rotate(-0.12);
    c.beginPath(); c.moveTo(-W * 0.7, -34);
    for (let x = -W * 0.7; x <= -W * 0.7 + W * 1.4 * sweep; x += 40) c.lineTo(x, -40 + Math.sin(x * 0.03) * 8);
    const xe = -W * 0.7 + W * 1.4 * sweep;
    c.lineTo(xe + 30, 0); c.lineTo(xe, 42);
    for (let x = xe; x >= -W * 0.7; x -= 40) c.lineTo(x, 40 + Math.sin(x * 0.05) * 10);
    c.closePath(); c.fillStyle = 'rgba(30,20,16,0.82)'; c.fill();
    c.lineWidth = 6; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.stroke();
    c.shadowBlur = 0;
    c.font = `bold 54px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 6; c.strokeStyle = 'rgba(20,12,10,0.9)'; c.strokeText(name, 0, 2); c.fillStyle = col; c.fillText(name, 0, 2);
    c.restore();
  }
  // a vermilion seal stamp (victory, buttons drawn on canvas)
  function seal(x, y, size, txt, font, k = 1) {
    c.save(); c.translate(x, y); c.rotate(-0.08); const s2 = 1 + (1 - Math.min(1, k)) * 0.6; c.scale(s2, s2);
    c.globalAlpha = Math.min(1, k * 1.5);
    c.beginPath(); c.roundRect(-size / 2, -size / 2, size, size, size * 0.12); c.fillStyle = '#c8463a'; c.fill();
    c.lineWidth = 3; c.strokeStyle = '#fff0e0'; c.beginPath(); c.roundRect(-size / 2 + 6, -size / 2 + 6, size - 12, size - 12, size * 0.08); c.stroke();
    c.font = `bold ${size * 0.42}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff4e6'; c.fillText(txt, 0, 2);
    c.restore();
  }

  // ---- Map icons: each node kind drawn, never a glyph ------------------------------------------
  function cloudShape(x, y) { c.beginPath(); c.moveTo(x - 30, y + 14); c.quadraticCurveTo(x - 38, y - 4, x - 20, y - 8); c.quadraticCurveTo(x - 16, y - 28, x + 2, y - 22);
    c.quadraticCurveTo(x + 18, y - 32, x + 24, y - 12); c.quadraticCurveTo(x + 40, y - 6, x + 30, y + 14); c.closePath(); }
  function icon(kind, x, y, s, col, t, dim) {
    c.save(); c.translate(x, y); c.scale(s, s); if (dim) c.globalAlpha = 0.45;
    // base emblem: its shape carries the node's meaning (art bible §3)
    const base = rgrad(0, 0, 28, '#fffaf0', col);
    if (kind === 'boss') { const p = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + TAU / 16; p.push(Math.cos(a) * 29, Math.sin(a) * 29); } poly(p); fillStroke(base, 2.2); }
    else if (kind === 'elite') { const p = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 24 : 31; p.push(Math.cos(a) * r, Math.sin(a) * r); } poly(p); fillStroke(base, 2); }
    else if (kind === 'sect' || kind === 'war') { c.beginPath(); c.roundRect(-25, -25, 50, 50, 7); fillStroke(base, 2.2); }
    else if (kind === 'stele') { c.beginPath(); c.roundRect(-19, -28, 38, 56, 5); fillStroke(base, 2.2); }
    else if (kind === 'event') { cloudShape(0, 2); fillStroke(base, 2); }
    else if (kind === 'beauty') { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ell(Math.cos(a) * 15, Math.sin(a) * 15, 14, 9, a); fillStroke(alpha('#ffd8e6', 0.95), 1.2); } ell(0, 0, 16, 16); fillStroke(base, 1.6); }
    else if (kind === 'town') { poly([-30, -4, 0, -26, 30, -4, 24, -4, 24, 24, -24, 24, -24, -4]); fillStroke(base, 2.2); }
    else if (kind === 'portal') { c.beginPath(); c.moveTo(-24, 26); c.lineTo(-24, -2); c.arc(0, -2, 24, Math.PI, 0); c.lineTo(24, 26); c.closePath(); fillStroke(base, 2.2); }
    else { ell(0, 0, 27, 27); fillStroke(base, 2.2); }
    switch (kind) {
      case 'ground': line(-12, 12, 12, -12, 4, '#3a3a4a'); line(12, 12, -12, -12, 4, '#3a3a4a'); line(-14, -6, -6, -14, 3, '#d8b050'); line(14, -6, 6, -14, 3, '#d8b050'); break;
      case 'elite': poly([-14, -10, 0, 16, 14, -10, 6, -4, 0, 6, -6, -4]); fillStroke('#f0f0f0', 1.5); ell(-6, -10, 3, 3); c.fillStyle = '#c02020'; c.fill(); ell(6, -10, 3, 3); c.fill(); break;
      case 'boss': c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(-16, 16, 0, 16); c.quadraticCurveTo(16, 16, 14, -6); c.quadraticCurveTo(0, -18, -14, -6); fillStroke('#7a1a2a', 1.5); line(-14, -6, -20, -20, 3, '#e8dcc0'); line(14, -6, 20, -20, 3, '#e8dcc0'); eye(-6, 0, 3, '#ffe86a'); eye(6, 0, 3, '#ffe86a'); break;
      case 'town': c.fillStyle = '#a03028'; c.fillRect(-10, -2, 20, 14); poly([-18, -2, 18, -2, 10, -12, -10, -12]); fillStroke('#3a3a4a', 1.2); poly([-12, -12, 12, -12, 6, -20, -6, -20]); fillStroke('#3a3a4a', 1.2); break;
      case 'event': c.fillStyle = '#f4e8c8'; c.fillRect(-12, -14, 24, 28); line(-14, -14, 14, -14, 4, '#7a4a2a'); line(-14, 14, 14, 14, 4, '#7a4a2a'); c.beginPath(); c.arc(0, -2, 6, Math.PI, 0.5 * Math.PI); c.lineWidth = 2.5; c.strokeStyle = '#7a3a2a'; c.stroke(); ell(0, 9, 1.8, 1.8); c.fillStyle = '#7a3a2a'; c.fill(); break;
      case 'stele': poly([-10, 16, -10, -10, 0, -18, 10, -10, 10, 16]); fillStroke('#8a8a9a', 1.5); for (let i = 0; i < 3; i++) line(-4, -6 + i * 7, 4, -6 + i * 7, 1.5, '#3a3a4a'); break;
      case 'sect': line(-14, 16, -14, -10, 4, '#a02828'); line(14, 16, 14, -10, 4, '#a02828'); poly([-20, -10, 20, -10, 16, -16, -16, -16]); fillStroke('#3a3a4a', 1); line(-16, -4, 16, -4, 3, '#a02828'); break;
      case 'beauty': for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.3; ell(Math.cos(a) * 9, Math.sin(a) * 9, 8, 5, a); fillStroke('#ffb8d0', 1); } ell(0, 0, 5, 5); c.fillStyle = '#ffd25a'; c.fill(); break;
      case 'portal': c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.lineWidth = 5; c.strokeStyle = '#3a3a4a'; c.stroke(); c.beginPath(); c.arc(0, 0, 11, t, t + 4); c.lineWidth = 3; c.strokeStyle = col; c.stroke(); break;
      case 'war': poly([-4, 16, -4, -18, 16, -12, -4, -6]); fillStroke('#c02020', 1.5); line(-4, 16, -4, -18, 3, '#3a3a4a'); line(-16, 14, 6, -4, 3, '#d0d8e8'); break;
    }
    c.restore();
  }

  // ---- Effects --------------------------------------------------------------------------------
  function slash(x, y, r, col, k) { // k 0..1 progress
    c.save(); c.translate(x, y); c.rotate(-0.6); c.globalAlpha = 1 - k;
    c.beginPath(); c.arc(0, 0, r, -1.2 + k * 0.6, 0.8 + k * 0.6); c.lineWidth = 10 * (1 - k) + 2; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 16; c.stroke();
    c.restore();
  }
  function burst(x, y, r, col, k) {
    c.save(); c.globalAlpha = 1 - k;
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line(x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, x + Math.cos(a) * r * (k + 0.4), y + Math.sin(a) * r * (k + 0.4), 4, col); }
    ell(x, y, r * (0.3 + k), r * (0.3 + k)); c.fillStyle = alpha(col.startsWith('#') ? col : '#ffffff', 0.25); c.fill();
    c.restore();
  }
  function bolt(x0, y0, x1, y1, col, seed) {
    c.save(); c.beginPath(); c.moveTo(x0, y0);
    for (let i = 1; i < 7; i++) { const k = i / 7; c.lineTo(x0 + (x1 - x0) * k + (hash(seed + i) - 0.5) * 40, y0 + (y1 - y0) * k); }
    c.lineTo(x1, y1); c.lineWidth = 4; c.strokeStyle = col; c.shadowColor = col; c.shadowBlur = 20; c.stroke(); c.restore();
  }
  function shieldBubble(x, y, r, t) {
    c.save(); ell(x, y, r, r * 1.2); c.fillStyle = 'rgba(120,200,255,0.12)'; c.fill();
    c.lineWidth = 2; c.strokeStyle = `rgba(160,220,255,${0.5 + 0.3 * Math.sin(t * 4)})`; c.stroke(); c.restore();
  }
  // a small drawn item glyph for inventory rows: pill, herb, stone, page
  function item(kind, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (kind === 'pill') { ell(0, 0, 9, 9); fillStroke(rgrad(0, 0, 9, '#ffffff', col || '#e04a4a'), 1.5); }
    else if (kind === 'herb') { line(0, 10, 0, -6, 2, '#3a6a2a'); ell(-5, -4, 6, 3, -0.6); fillStroke('#6cc26a', 1); ell(5, -8, 6, 3, 0.6); fillStroke('#6cc26a', 1); ell(0, -12, 3, 3); c.fillStyle = '#ff6a8a'; c.fill(); }
    else if (kind === 'stone') { poly([0, -10, 9, -2, 5, 10, -5, 10, -9, -2]); fillStroke(grad(0, -10, 0, 10, '#c8f4ff', '#3aa8d8'), 1.5); }
    else if (kind === 'page') { c.fillStyle = '#f4e8c8'; c.fillRect(-7, -10, 14, 20); line(-4, -5, 4, -5, 1.2, '#7a4a2a'); line(-4, 0, 4, 0, 1.2, '#7a4a2a'); line(-4, 5, 2, 5, 1.2, '#7a4a2a'); }
    c.restore();
  }

  return { use(ctx) { c = ctx; }, paper, brushCut, seal, background, cultivator, enemy, portrait, icon, slash, burst, bolt, shieldBubble, lawRing, item, weapon, SHAPES, shade, alpha };
})();
