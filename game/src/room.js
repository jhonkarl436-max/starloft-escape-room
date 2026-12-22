// game/src/room.js

export function drawRoom(ctx, s, t) {
  const { width: W, height: H } = ctx.canvas;
  ctx.save();

  // Apply shake if any
  let offsetX = 0, offsetY = 0;
  if (s.shake && s.shake > 0) {
    offsetX = (Math.sin(t * 50) * s.shake);
    offsetY = (Math.cos(t * 43) * s.shake);
    ctx.translate(offsetX, offsetY);
  }

  // Background gradient: brighter warm wall gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, '#362619');
  bgGrad.addColorStop(0.5, '#4a3628');
  bgGrad.addColorStop(1, '#2b1f17');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Helper functions
  function rr(x, y, w, h, r = 4) {
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    ctx.fill();
  }

  function wood(x, y, w, h, baseColor, grainColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = grainColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let py = y + 15; py < y + h; py += 22) {
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
    }
    for (let px = x + 35; px < x + w; px += 45) {
      ctx.moveTo(px, y);
      ctx.lineTo(px, y + h);
    }
    ctx.stroke();
  }

  function glow(color, blur = 15, fn) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    fn();
    ctx.restore();
  }

  function drawHighContrastPill(text, cx, cy) {
    ctx.save();
    ctx.font = 'bold 13px sans-serif';
    const m = ctx.measureText(text);
    const tw = m.width + 18;
    const th = 24;
    ctx.fillStyle = '#020617';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(cx - tw / 2, cy - th / 2, tw, th, 6);
    } else {
      ctx.rect(cx - tw / 2, cy - th / 2, tw, th);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy);
    ctx.restore();
  }

  // State checks for inventory items
  const hasPrism = s.prism || s.hasPrism || s.prismCollected || s.prismOwned || (s.inventory && s.inventory.includes('prism')) || s.hasItem?.('prism');
  const isCabinetOpen = s.cabinetOpen || s.cabinetUnlocked || s.prismCollected;

  // 1. Walls & Floor & Roof beams
  wood(0, 56, W, 504, '#3d2e20', '#251a12'); // brighter warm wooden walls
  wood(0, 560, W, 64, '#523c2a', '#302217'); // floor planks

  // Sloped attic roof beams (angles)
  ctx.fillStyle = '#2c1e14';
  ctx.beginPath();
  ctx.moveTo(0, 56); ctx.lineTo(400, 56); ctx.lineTo(0, 300); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(W, 56); ctx.lineTo(W - 400, 56); ctx.lineTo(W, 300); ctx.fill();

  // Wooden cross beams
  ctx.strokeStyle = '#20150f';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(0, 180); ctx.lineTo(W, 180);
  ctx.moveTo(200, 56); ctx.lineTo(200, 560);
  ctx.moveTo(1080, 56); ctx.lineTo(1080, 560);
  ctx.stroke();

  // Golden dawn light beam from skylight across room
  const dawnGrad = ctx.createLinearGradient(1002, 202, 300, 500);
  dawnGrad.addColorStop(0, 'rgba(253, 224, 71, 0.35)');
  dawnGrad.addColorStop(0.5, 'rgba(251, 191, 36, 0.15)');
  dawnGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = dawnGrad;
  ctx.beginPath();
  ctx.moveTo(950, 202); ctx.lineTo(1050, 202); ctx.lineTo(200, 560); ctx.lineTo(50, 560);
  ctx.fill();

  // If prism is owned, add extra bright prismatic rainbow/golden glow beam
  if (hasPrism) {
    glow('#38bdf8', 25, () => {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(1120, 240);
      ctx.lineTo(640, 380);
      ctx.lineTo(200, 560);
      ctx.stroke();
    });
  }

  // String of warm bulbs across top beam (y=180)
  for (let bx = 80; bx < W; bx += 180) {
    ctx.fillStyle = '#20150f';
    ctx.fillRect(bx - 4, 172, 8, 14);
    glow('#fde047', 14, () => {
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(bx, 192, 8, 0, Math.PI * 2); ctx.fill();
    });
  }

  // OBJECT 1: MURAL FAJAR DI DINDING KIRI ATAS (DAWN MURAL)
  ctx.save();
  const dawnMuralGrad = ctx.createLinearGradient(45, 65, 195, 135);
  dawnMuralGrad.addColorStop(0, '#f59e0b');
  dawnMuralGrad.addColorStop(0.5, '#db2777');
  dawnMuralGrad.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = dawnMuralGrad;
  ctx.fillRect(45, 65, 150, 70);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 4; ctx.strokeRect(45, 65, 150, 70);
  // Constellation lines & stars on dawn mural
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(60, 90); ctx.lineTo(90, 80); ctx.lineTo(120, 105); ctx.lineTo(150, 85); ctx.lineTo(180, 110);
  ctx.stroke();
  [[60, 90], [90, 80], [120, 105], [150, 85], [180, 110]].forEach(([mx, my]) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(mx, my, 3, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('DAWN MURAL', 120, 122);
  ctx.restore();

  // OBJECT 4: ORRERY GANTUNG DARI LANGIT-LANGIT TENGAH (ORRERY)
  ctx.save();
  ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(640, 56); ctx.lineTo(640, 135); ctx.stroke();
  // Orrery brass rings & central sun/planets
  ctx.translate(640, 155);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 48, 18, t * 0.5, 0, Math.PI * 2);
  ctx.ellipse(0, 0, 72, 26, -t * 0.3, 0, Math.PI * 2);
  ctx.stroke();
  // Central sun
  glow('#f59e0b', 12, () => {
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
  });
  // Orbiting planets
  const px1 = Math.cos(t * 1.2) * 48;
  const py1 = Math.sin(t * 1.2) * 18;
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath(); ctx.arc(px1, py1, 5, 0, Math.PI * 2); ctx.fill();

  const px2 = Math.cos(-t * 0.8) * 72;
  const py2 = Math.sin(-t * 0.8) * 26;
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(px2, py2, 6, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('ORRERY', 0, 36);
  ctx.restore();

  // Hanging star ornaments from beams
  [260, 840].forEach((hx, i) => {
    ctx.strokeStyle = '#9c7d58';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(hx, 180); ctx.lineTo(hx, 250 + (i % 2) * 30); ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('★', hx, 258 + (i % 2) * 30);
  });

  // Framed constellation posters on walls
  ctx.fillStyle = '#2d2218';
  ctx.fillRect(235, 105, 82, 110);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3.5; ctx.strokeRect(235, 105, 82, 110);
  ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('CYGNUS', 276, 160);

  ctx.fillStyle = '#2d2218';
  ctx.fillRect(820, 305, 92, 126);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3.5; ctx.strokeRect(820, 305, 92, 126);
  ctx.fillText('LYRA', 866, 368);

  // CENTER WALL POSTER: 3 LOCKS - 16 CLUES AND 14 HOTSPOTS
  ctx.fillStyle = '#fef9e7';
  ctx.fillRect(455, 95, 150, 165);
  ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 5; ctx.strokeRect(455, 95, 150, 165);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2; ctx.strokeRect(461, 101, 138, 153);
  
  ctx.fillStyle = '#1e1b18';
  ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('STARLOFT', 530, 125);

  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#b45309';
  ctx.fillText('3 LOCKS - 16 CLUES', 530, 148);
  ctx.fillText('14 HOTSPOTS', 530, 168);

  // Comet glyph and label
  ctx.font = '36px sans-serif';
  ctx.fillStyle = '#b91c1c';
  ctx.fillText('☄', 530, 204);
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('COMET', 530, 235);

  // Bookshelf left (36,118,180,262) - dense with small items
  wood(36, 118, 180, 262, '#332318', '#1a100a');
  ctx.strokeStyle = '#523825'; ctx.lineWidth = 4; ctx.strokeRect(36, 118, 180, 262);
  ctx.fillStyle = '#1f140e';
  ctx.fillRect(40, 200, 172, 8);
  ctx.fillRect(40, 290, 172, 8);
  const bookColors = ['#991b1b', '#1e3a8a', '#166534', '#b45309', '#4338ca', '#047857', '#c2410c', '#374151'];
  for (let bx = 46; bx < 200; bx += 16) {
    ctx.fillStyle = bookColors[(bx * 3) % bookColors.length];
    const bh = 55 + ((bx * 7) % 22);
    ctx.fillRect(bx, 200 - bh, 13, bh);
  }
  for (let bx = 48; bx < 200; bx += 18) {
    ctx.fillStyle = bookColors[(bx * 5) % bookColors.length];
    const bh = 48 + ((bx * 3) % 26);
    ctx.fillRect(bx, 290 - bh, 15, bh);
  }
  // Globe on top shelf area
  ctx.fillStyle = '#22c55e';
  ctx.beginPath(); ctx.arc(126, 96, 24, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5; ctx.stroke();

  // Shelf with jars/candles on right wall (x: 925, y: 440, w: 150, h: 38)
  wood(925, 440, 150, 38, '#332318', '#1a100a');
  ctx.strokeStyle = '#523825'; ctx.lineWidth = 3; ctx.strokeRect(925, 440, 150, 38);
  [945, 985, 1025, 1055].forEach((jx, i) => {
    ctx.fillStyle = 'rgba(200, 230, 255, 0.5)';
    ctx.fillRect(jx, 412, 22, 28);
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 1.5; ctx.strokeRect(jx, 412, 22, 28);
    ctx.fillStyle = i === 0 ? '#10b981' : i === 1 ? '#f59e0b' : i === 2 ? '#ef4444' : '#a855f7';
    ctx.fillRect(jx + 3, 418, 16, 18);
  });

  // OBJECT 2: ASTROLABE CINCIN KUNINGAN DI MEJA KANAN BAWAH (ASTROLABE)
  ctx.save();
  ctx.translate(990, 410);
  ctx.fillStyle = '#3a2b1f';
  ctx.fillRect(-40, 10, 80, 22);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2; ctx.strokeRect(-40, 10, 80, 22);
  // Brass Astrolabe rings
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.ellipse(0, 0, 24, 10, t, 0, Math.PI * 2);
  ctx.stroke();
  glow('#fde047', 10, () => {
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
  });
  drawHighContrastPill('ASTROLABE', 0, 48);
  ctx.restore();

  // Wall clock (330,104,96,150) - adjusted position so it doesn't overlap mural
  ctx.fillStyle = '#221912';
  ctx.beginPath(); ctx.arc(378, 179, 48, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(378, 179); ctx.lineTo(378, 142);
  ctx.moveTo(378, 179); ctx.lineTo(406, 185);
  ctx.stroke();

  // Rug center floor with pattern
  ctx.fillStyle = '#7a382b';
  ctx.beginPath();
  ctx.ellipse(640, 560, 230, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = '#5c2219'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(640, 560, 170, 38, 0, 0, Math.PI * 2);
  ctx.ellipse(640, 560, 100, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Cat silhouette sleeping on rug
  ctx.fillStyle = '#140f0c';
  ctx.beginPath();
  ctx.ellipse(625, 565, 52, 26, 0, 0, Math.PI * 2);
  ctx.arc(665, 552, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(655, 538); ctx.lineTo(662, 524); ctx.lineTo(669, 540);
  ctx.moveTo(673, 538); ctx.lineTo(680, 524); ctx.lineTo(687, 540);
  ctx.fill();
  ctx.strokeStyle = '#140f0c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(573, 570); ctx.quadraticCurveTo(555, 560, 565, 545); ctx.stroke();

  // Desk left-bottom (60,420,380,190)
  wood(60, 420, 380, 190, '#3a2b1f', '#221811');
  ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 5; ctx.strokeRect(60, 420, 380, 190);
  ctx.fillStyle = '#221811';
  ctx.fillRect(72, 610, 18, 75);
  ctx.fillRect(410, 610, 18, 75);

  // Table Lamp (Menyala) on desk
  ctx.fillStyle = '#d4af37';
  ctx.fillRect(100, 360, 12, 60);
  ctx.beginPath(); ctx.arc(106, 360, 22, Math.PI, 0); ctx.fill();
  glow('#fde047', 25, () => {
    ctx.fillStyle = 'rgba(254, 240, 138, 0.7)';
    ctx.beginPath(); ctx.arc(106, 345, 26, 0, Math.PI * 2); ctx.fill();
  });
  // Lit Candle beside lamp
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(140, 380, 12, 40);
  glow('#fbbf24', 15, () => {
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.ellipse(146, 372, 5, 10, 0, 0, Math.PI * 2); ctx.fill();
  });

  // Big star chart paper on top (96,392,250,96)
  ctx.fillStyle = '#fef9e7';
  ctx.fillRect(96, 392, 250, 96);
  ctx.strokeStyle = '#c2b29c'; ctx.lineWidth = 2; ctx.strokeRect(96, 392, 250, 96);
  ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, 420); ctx.lineTo(140, 410); ctx.lineTo(170, 430); ctx.lineTo(200, 415);
  ctx.stroke();
  ctx.fillStyle = '#1e3a8a';
  [[110, 420], [140, 410], [170, 430], [200, 415]].forEach(([cx, cy]) => {
    ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
  });
  // Comet glyph inside red circle on chart
  ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(280, 430, 32, 0, Math.PI * 2); ctx.stroke();
  ctx.font = '42px sans-serif';
  ctx.fillStyle = '#b91c1c';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('☄', 280, 434);
  ctx.font = 'bold 12px sans-serif';
  ctx.fillStyle = '#b91c1c';
  ctx.fillText('COMET', 280, 470);

  // Crates near desk & plant
  wood(410, 410, 70, 70, '#423122', '#2a1e14');
  ctx.strokeStyle = '#221811'; ctx.lineWidth = 2.5; ctx.strokeRect(410, 410, 70, 70);
  ctx.fillStyle = '#9a3412';
  rr(420, 340, 48, 56, 4);
  ctx.fillStyle = '#166534';
  for (let px = 0; px < 5; px++) {
    ctx.beginPath(); ctx.arc(430 + px * 8, 335 - (px % 2) * 10, 16, 0, Math.PI * 2); ctx.fill();
  }

  // Hanging lamp with warm glow
  ctx.strokeStyle = '#221811'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(640, 56); ctx.lineTo(640, 160); ctx.stroke();
  ctx.fillStyle = '#d4af37';
  ctx.beginPath(); ctx.arc(640, 165, 26, 0, Math.PI); ctx.fill();
  const lampGrad = ctx.createRadialGradient(640, 175, 10, 640, 175, 300);
  lampGrad.addColorStop(0, 'rgba(255, 220, 130, 0.3)');
  lampGrad.addColorStop(1, 'rgba(255, 220, 130, 0)');
  ctx.fillStyle = lampGrad;
  ctx.fillRect(340, 56, 600, 504);

  // Brass dial cabinet center-left (420,330,150,270)
  wood(420, 330, 150, 270, '#36281c', '#201610');
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 4; ctx.strokeRect(420, 330, 150, 270);
  const dialX = 495, dialY = 410, dialR = 52;
  ctx.fillStyle = '#1c1511';
  ctx.beginPath(); ctx.arc(dialX, dialY, dialR, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 6; ctx.stroke();
  
  const glyphs = ['☾', '☄', '○', '✚', '△', '〜', '◆', '☀'];
  const activeGlyphIndex = (s.dialIndex !== undefined && s.dialIndex >= 0 && s.dialIndex < glyphs.length) ? s.dialIndex : 0;
  glyphs.forEach((g, i) => {
    const angle = (i / glyphs.length) * Math.PI * 2 - Math.PI / 2;
    const gx = dialX + Math.cos(angle) * (dialR - 15);
    const gy = dialY + Math.sin(angle) * (dialR - 15);
    ctx.font = '14px sans-serif';
    ctx.fillStyle = (i === activeGlyphIndex) ? '#fde047' : '#a89880';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(g, gx, gy);
  });
  ctx.font = '30px sans-serif';
  ctx.fillStyle = '#fef08a';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  glow('#f59e0b', 12, () => {
    ctx.fillText(glyphs[activeGlyphIndex], dialX, dialY);
  });

  // Drawer below (420,492,144,104)
  if (s.drawerOpen) {
    ctx.fillStyle = '#1c1511';
    ctx.fillRect(426, 492, 132, 96);
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.strokeRect(426, 492, 132, 96);
    if (!s.crankInstalled) {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(450, 540); ctx.lineTo(480, 540); ctx.lineTo(480, 520);
      ctx.stroke();
      glow('#ffffff', 10, () => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(480, 520, 6, 0, Math.PI * 2); ctx.fill();
      });
    }
    if (!s.lensInstalled) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(520, 540, 18, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2.5; ctx.stroke();
      glow('#38bdf8', 14, () => {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.beginPath(); ctx.arc(520, 540, 14, 0, Math.PI * 2); ctx.fill();
      });
    }
  } else {
    wood(424, 492, 136, 100, '#423122', '#2a1e14');
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.strokeRect(424, 492, 136, 100);
    ctx.fillStyle = '#0f0c0a';
    ctx.beginPath(); ctx.arc(492, 538, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(490, 538, 4, 14);
  }

  // Telescopic rendering: clear, thick, robust brass tube with tripod & cross brace
  ctx.save();
  ctx.translate(710, 440);
  ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(-90, 168);
  ctx.moveTo(0, 0); ctx.lineTo(90, 168);
  ctx.moveTo(0, 0); ctx.lineTo(18, 168);
  ctx.stroke();
  ctx.strokeStyle = '#3a261a'; ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-50, 100); ctx.lineTo(55, 100);
  ctx.stroke();

  ctx.rotate(-Math.PI / 6);
  const tubeGrad = ctx.createLinearGradient(0, -30, 0, 30);
  tubeGrad.addColorStop(0, '#fef08a');
  tubeGrad.addColorStop(0.3, '#d4af37');
  tubeGrad.addColorStop(0.7, '#b45309');
  tubeGrad.addColorStop(1, '#78350f');
  ctx.fillStyle = tubeGrad;
  ctx.fillRect(-120, -32, 240, 64);
  ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3;
  ctx.strokeRect(-120, -32, 240, 64);

  [-60, 0, 60].forEach(bx => {
    ctx.fillStyle = '#451a03';
    ctx.fillRect(bx - 5, -34, 10, 68);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.5;
    ctx.strokeRect(bx - 5, -34, 10, 68);
  });

  ctx.fillStyle = '#1e1b18';
  ctx.fillRect(-136, -18, 18, 36);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2.5; ctx.strokeRect(-136, -18, 18, 36);
  if (s.lensInstalled) {
    glow('#38bdf8', 15, () => {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(-136, 0, 10, 0, Math.PI * 2); ctx.fill();
    });
  }

  ctx.fillStyle = '#92400e';
  ctx.fillRect(-45, -48, 65, 16);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 2; ctx.strokeRect(-45, -48, 65, 16);

  if (s.crankInstalled) {
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(20, 32); ctx.lineTo(20, 56); ctx.lineTo(42, 56);
    ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.arc(42, 56, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  if (s.crankInstalled && s.lensInstalled && s.hatchOpen) {
    const beamGrad = ctx.createLinearGradient(700, 360, 950, 180);
    beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    beamGrad.addColorStop(1, 'rgba(200, 230, 255, 0.05)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(680, 370); ctx.lineTo(720, 350); ctx.lineTo(1050, 150); ctx.lineTo(950, 120);
    ctx.fill();
  }

  // OBJECT 3: KABINET BESI BERKUNCI DI DINDING KANAN BERLABEL CABINET DENGAN GEMBOK TERLIHAT, TERBUKA DAN PRISM BERSINAR BILA PRISM SUDAH DI INVENTORY
  ctx.save();
  const cabX = 1095, cabY = 195, cabW = 85, cabH = 150;
  // Iron cabinet body
  ctx.fillStyle = '#222831';
  ctx.fillRect(cabX, cabY, cabW, cabH);
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3.5; ctx.strokeRect(cabX, cabY, cabW, cabH);

  if (isCabinetOpen || hasPrism) {
    // Open cabinet door showing interior and prism glowing
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(cabX + 6, cabY + 6, cabW - 12, cabH - 12);
    if (!hasPrism) {
      // Prism inside shining
      glow('#38bdf8', 20, () => {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(cabX + cabW / 2, cabY + 50);
        ctx.lineTo(cabX + cabW / 2 - 18, cabY + 95);
        ctx.lineTo(cabX + cabW / 2 + 18, cabY + 95);
        ctx.closePath();
        ctx.fill();
      });
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.font = '11px sans-serif'; ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center';
      ctx.fillText('(EMPTY)', cabX + cabW / 2, cabY + cabH / 2);
    }
  } else {
    // Locked cabinet with visible padlock
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cabX + cabW / 2, cabY); ctx.lineTo(cabX + cabW / 2, cabY + cabH);
    ctx.stroke();

    // Padlock
    ctx.fillStyle = '#d4af37';
    ctx.beginPath(); ctx.arc(cabX + cabW / 2, cabY + cabH / 2, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cabX + cabW / 2, cabY + cabH / 2 - 8, 8, Math.PI, 0); ctx.stroke();
  }

  drawHighContrastPill('CABINET', cabX + cabW / 2, cabY + cabH + 16);
  ctx.restore();

  // Globe (1120,438,130,172)
  ctx.fillStyle = '#3a2e25';
  ctx.beginPath(); ctx.moveTo(1155, 604); ctx.lineTo(1205, 604); ctx.lineTo(1195, 536); ctx.lineTo(1165, 536); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#2e221b';
  ctx.fillRect(1164, 528, 32, 16);
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3.5;
  ctx.strokeRect(1164, 528, 32, 16);
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath(); ctx.arc(1180, 466, 52, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(1180, 466, 26, 52, 0, 0, Math.PI * 2);
  ctx.ellipse(1180, 466, 52, 26, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Skylight hatch top-right (912,76,240,252)
  const skylightX = 1002, skylightY = 202, skylightR = 126;
  ctx.save();
  ctx.beginPath();
  ctx.arc(skylightX, skylightY, skylightR, 0, Math.PI * 2);
  ctx.clip();

  const skyGrad = ctx.createLinearGradient(skylightX - skylightR, skylightY - skylightR, skylightX + skylightR, skylightY + skylightR);
  skyGrad.addColorStop(0, '#020617');
  skyGrad.addColorStop(0.5, '#0f172a');
  skyGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(skylightX - skylightR - 10, skylightY - skylightR - 10, skylightR * 2 + 20, skylightR * 2 + 20);

  ctx.fillStyle = '#f8fafc';
  glow('#e2e8f0', 20, () => {
    ctx.beginPath(); ctx.arc(skylightX + 40, skylightY - 40, 26, 0, Math.PI * 2); ctx.fill();
  });

  if (s.stars && Array.isArray(s.stars)) {
    s.stars.forEach((star, idx) => {
      const phaseOffset = (t * 3 + (star.phase || idx)) % (Math.PI * 2);
      const alpha = 0.4 + 0.6 * Math.sin(phaseOffset);
      const sx = skylightX - skylightR + (star.x % (skylightR * 2));
      const sy = skylightY - skylightR + (star.y % (skylightR * 2));
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.beginPath(); ctx.arc(sx, sy, star.r || 2, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    for (let i = 0; i < 15; i++) {
      const sx = skylightX - 90 + (i * 37) % 180;
      const sy = skylightY - 90 + (i * 23) % 180;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(sx, sy, 2, 0, Math.PI * 2); ctx.fill();
    }
  }

  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(skylightX - 60, skylightY - 20);
  ctx.lineTo(skylightX + 20, skylightY + 40);
  ctx.stroke();
  glow('#38bdf8', 15, () => {
    ctx.fillStyle = '#f0fdf4';
    ctx.beginPath(); ctx.arc(skylightX - 60, skylightY - 20, 5, 0, Math.PI * 2); ctx.fill();
  });

  ctx.restore();

  // Brass ring frame with rivets
  ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(skylightX, skylightY, skylightR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#92400e';
  for (let ri = 0; ri < 12; ri++) {
    const angle = (ri / 12) * Math.PI * 2;
    const rx = skylightX + Math.cos(angle) * (skylightR + 4);
    const ry = skylightY + Math.sin(angle) * (skylightR + 4);
    ctx.beginPath(); ctx.arc(rx, ry, 3.5, 0, Math.PI * 2); ctx.fill();
  }

  // HEAVY CHAIN & BRASS PADLOCK (LOCK 3) ACROSS SKYLIGHT HATCH IF NOT OPEN
  if (!s.hatchOpen) {
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(skylightX - 90, skylightY - 90); ctx.lineTo(skylightX + 90, skylightY + 90);
    ctx.moveTo(skylightX - 90, skylightY + 90); ctx.lineTo(skylightX + 90, skylightY - 90);
    ctx.stroke();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(skylightX - 90, skylightY - 90); ctx.lineTo(skylightX + 90, skylightY + 90);
    ctx.moveTo(skylightX - 90, skylightY + 90); ctx.lineTo(skylightX + 90, skylightY - 90);
    ctx.stroke();

    // Brass padlock in center of hatch with LOCK 3 label
    ctx.fillStyle = '#d4af37';
    ctx.beginPath(); ctx.arc(skylightX, skylightY, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(skylightX, skylightY - 14, 12, Math.PI, 0); ctx.stroke();
    
    ctx.fillStyle = '#020617';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('LOCK 3', skylightX, skylightY + 2);
  }

  // Hatch open moonlight shaft and swung lid
  if (s.hatchOpen) {
    const beamShaft = ctx.createLinearGradient(skylightX, skylightY, 600, 560);
    beamShaft.addColorStop(0, 'rgba(224, 242, 254, 0.4)');
    beamShaft.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = beamShaft;
    ctx.beginPath();
    ctx.moveTo(skylightX - skylightR, skylightY);
    ctx.lineTo(skylightX + skylightR, skylightY);
    ctx.lineTo(720, 560);
    ctx.lineTo(520, 560);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 5;
    ctx.save();
    ctx.translate(skylightX - skylightR - 20, skylightY);
    ctx.rotate(-0.5);
    ctx.fillRect(-80, -120, 80, 240);
    ctx.strokeRect(-80, -120, 80, 240);
    ctx.restore();
  }

  // Ladder to hatch
  ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(820, 560); ctx.lineTo(920, 320);
  ctx.moveTo(850, 560); ctx.lineTo(950, 320);
  ctx.stroke();
  ctx.lineWidth = 3.5;
  for (let ly = 340; ly < 550; ly += 35) {
    const rx1 = 820 + (ly - 320) * ((920 - 820) / 240);
    const rx2 = 850 + (ly - 320) * ((950 - 850) / 240);
    ctx.beginPath(); ctx.moveTo(rx1, ly); ctx.lineTo(rx2, ly + 5); ctx.stroke();
  }

  // Keypad panel right wall (1168,336,84,168) - adjusted to not overlap cabinet
  wood(1168, 356, 84, 168, '#1e293b', '#0f172a');
  ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; ctx.strokeRect(1168, 356, 84, 168);
  ctx.fillStyle = '#022c22';
  ctx.fillRect(1176, 364, 68, 36);
  ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2; ctx.strokeRect(1176, 364, 68, 36);
  ctx.font = '16px monospace';
  ctx.fillStyle = '#34d399';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('----', 1210, 382);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const bx = 1182 + c * 21;
      const by = 410 + r * 21;
      ctx.fillStyle = '#334155';
      ctx.fillRect(bx, by, 18, 18);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, 18, 18);
    }
  }

  // Dust motes
  for (let i = 0; i < 20; i++) {
    const mx = (i * 73 + t * (15 + (i % 5))) % W;
    const my = (i * 41 + Math.sin(t + i) * 20) % (H - 120) + 60;
    ctx.fillStyle = 'rgba(255, 255, 200, 0.4)';
    ctx.beginPath(); ctx.arc(mx, my, 2, 0, Math.PI * 2); ctx.fill();
  }

  // Mandatory high contrast pills for lockers/hotspots
  drawHighContrastPill('LOCK 1', 495, 606);
  drawHighContrastPill('LOCK 2', 710, 606);
  drawHighContrastPill('LOCK 3 KEYPAD', 1210, 534);
  drawHighContrastPill('SKYLIGHT', skylightX, skylightY + skylightR + 14);

  ctx.restore();
}
