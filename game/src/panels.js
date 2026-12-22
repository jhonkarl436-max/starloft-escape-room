import { CLUES, clueCount } from './state.js';

const GLYPHS = ['☾', '☄', '○', '✚', '△', '〜', '◆', '☀'];
const NAMES = ['Moon', 'Comet', 'Ring', 'Cross', 'Peak', 'Wave', 'Diamond', 'Sun'];

function getInv(s) {
  if (!s || !s.inventory) return [];
  return s.inventory.map(i => {
    if (typeof i === 'string') return { id: i.toLowerCase(), name: i, icon: i };
    return { id: (i.id || '').toLowerCase(), name: i.name || i.id || '', icon: i.icon || '' };
  });
}

function hasItem(s, id) {
  if (id === 'crank' && s.crankTaken) return true;
  if (id === 'lens' && s.lensTaken) return true;
  if (id === 'map' && s.mapTaken) return true;
  return getInv(s).some(i => i.id.includes(id) || i.name.toLowerCase().includes(id));
}

export function panelButtons(s) {
  const view = s ? s.view : 'chart';
  const list = [];
  const px = 160, py = 70, pw = 960, ph = 580;

  if (view !== 'escape') {
    list.push({ action: 'close', x: px + pw - 130, y: py + 15, w: 115, h: 42, label: '✕ CLOSE' });
  }

  if (view === 'chart') {
    if (!s.mapTaken) {
      list.push({ action: 'take-map', x: px + pw / 2 - 130, y: py + ph - 90, w: 260, h: 52, label: 'TAKE STAR MAP' });
    }
  } else if (view === 'dial') {
    list.push({ action: 'dial-left', x: px + 80, y: py + 220, w: 100, h: 60, label: '◀ TURN' });
    list.push({ action: 'dial-right', x: px + pw - 180, y: py + 220, w: 100, h: 60, label: 'TURN ▶' });
    const latchLabel = s.drawerOpen ? 'DRAWER OPEN ✓' : 'PULL LATCH';
    list.push({ action: 'dial-latch', x: px + pw / 2 - 110, y: py + 390, w: 220, h: 50, label: latchLabel });

    if (s.drawerOpen) {
      if (!s.crankTaken) {
        list.push({ action: 'take-crank', x: px + pw / 2 - 160, y: py + 460, w: 140, h: 50, label: 'TAKE CRANK' });
      }
      if (!s.lensTaken) {
        list.push({ action: 'take-lens', x: px + pw / 2 + 20, y: py + 460, w: 140, h: 50, label: 'TAKE LENS' });
      }
    }
  } else if (view === 'telescope') {
    if (!s.crankInstalled || !s.lensInstalled) {
      if (!s.crankInstalled && hasItem(s, 'crank')) {
        list.push({ action: 'install-crank', x: px + 120, y: py + ph - 100, w: 220, h: 50, label: 'FIT BRASS CRANK' });
      }
      if (!s.lensInstalled && hasItem(s, 'lens')) {
        list.push({ action: 'install-lens', x: px + pw - 340, y: py + ph - 100, w: 220, h: 50, label: 'FIT STAR LENS' });
      }
    } else {
      if (!s.codeSeen) {
        list.push({ action: 'look', x: px + pw / 2 - 160, y: py + ph - 100, w: 320, h: 60, label: 'LOOK THROUGH TELESCOPE' });
      } else {
        list.push({ action: 'look', x: px + pw / 2 - 120, y: py + ph - 100, w: 240, h: 50, label: 'LOOK AGAIN' });
      }
    }
  } else if (view === 'keypad') {
    const gx = px + pw / 2 - 140;
    const gy = py + 270;
    const bw = 84, bh = 60, gap = 12;
    const keys = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['clear', '0', 'enter']
    ];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const k = keys[r][c];
        if (!k) continue;
        let bx = gx + c * (bw + gap);
        let by = gy + r * (bh + gap);
        let action = `key-${k}`;
        let label = k;
        let w = bw, h = bh;
        if (k === 'clear') {
          action = 'key-clear';
          label = 'CLEAR';
        } else if (k === 'enter') {
          action = 'key-enter';
          label = 'ENTER ↵';
        }
        list.push({ action, x: bx, y: by, w, h, label });
      }
    }
  } else if (view === 'escape') {
    list.push({ action: 'restart', x: 1280 / 2 - 140, y: 580, w: 280, h: 64, label: 'PLAY AGAIN' });
  }

  return list;
}

export function drawPanel(ctx, s, t) {
  const view = s ? s.view : 'chart';

  ctx.fillStyle = 'rgba(10, 10, 20, 0.85)';
  ctx.fillRect(0, 0, 1280, 720);

  if (view === 'escape') {
    const grad = ctx.createLinearGradient(0, 0, 0, 720);
    grad.addColorStop(0, '#020617');
    grad.addColorStop(0.5, '#1e1b4b');
    grad.addColorStop(1, '#f97316');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1280, 720);

    // Stars in escape sky
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath(); ctx.arc((i * 123) % 1280, (i * 77) % 450, 1.5 + (i % 2), 0, Math.PI * 2); ctx.fill();
    }

    // Moon
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(1050, 120, 36, 0, Math.PI * 2); ctx.fill();

    // Roof silhouette with open skylight and ladder
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.moveTo(0, 480); ctx.lineTo(450, 320); ctx.lineTo(830, 320); ctx.lineTo(1280, 480); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.closePath();
    ctx.fill();

    // Open skylight frame on roof
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 6;
    ctx.strokeRect(580, 260, 140, 110);
    ctx.fillStyle = 'rgba(186, 230, 253, 0.25)';
    ctx.fillRect(580, 260, 140, 110);

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 38px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('YOU ESCAPED THE STARLOFT!', 640, 90);

    const timeSec = s.time || 0;
    const mins = Math.floor(timeSec / 60);
    const secs = Math.floor(timeSec % 60);
    const timeStr = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    const moves = s.moves || 0;
    const cluesNum = clueCount(s);
    const hints = s.hintsUsed || s.hints || 0;

    ctx.font = 'bold 26px sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText('LOCKS 3/3   |   CLUES 16/16   |   HOTSPOTS 14', 640, 135);

    ctx.font = '20px sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`Peringkat: Grand Master Starlofter   |   Time: ${timeStr}   |   Moves: ${moves}`, 640, 175);

    ctx.fillStyle = '#fce4ec';
    ctx.font = '20px sans-serif';
    ctx.fillText('Climbed through the open skylight into the dawn under the stars.', 640, 215);

    drawButton(ctx, { x: 1280 / 2 - 140, y: 580, w: 280, h: 64, label: 'PLAY AGAIN', action: 'restart' }, '#15803d', '#22c55e', '#fff');
    return;
  }

  const sx = s && s.shake > 0 ? Math.sin(t * 60) * 6 * s.shake : 0;
  const px = 160 + sx, py = 70, pw = 960, ph = 580;

  const isParchment = (view === 'chart' || view === 'journal');
  ctx.fillStyle = isParchment ? '#f5ebd7' : '#1e2332';
  ctx.strokeStyle = isParchment ? '#8b4513' : '#c8a050';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 16);
  ctx.fill();
  ctx.stroke();

  drawButton(ctx, { x: px + pw - 130, y: py + 15, w: 115, h: 42, label: '✕ CLOSE', action: 'close' }, '#b71c1c', '#e53935', '#fff');

  ctx.fillStyle = isParchment ? '#3e2723' : '#ffd700';
  ctx.font = 'bold 32px sans-serif';
  ctx.textAlign = 'left';
  let titleText = 'PANEL';
  if (view === 'chart') titleText = 'STAR CHART';
  else if (view === 'dial') titleText = 'BRASS STAR DIAL';
  else if (view === 'telescope') titleText = 'TELESCOPE';
  else if (view === 'keypad') titleText = 'SKYLIGHT KEYPAD';
  else if (view === 'journal') titleText = `JOURNAL - CLUES ${clueCount(s)}/16`;
  ctx.fillText(titleText, px + 40, py + 55);

  ctx.strokeStyle = isParchment ? '#d7ccc8' : '#37474f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px + 40, py + 80);
  ctx.lineTo(px + pw - 40, py + 80);
  ctx.stroke();

  if (view === 'chart') {
    drawChartContent(ctx, s, px, py, pw, ph);
  } else if (view === 'dial') {
    drawDialContent(ctx, s, px, py, pw, ph);
  } else if (view === 'telescope') {
    drawTelescopeContent(ctx, s, px, py, pw, ph);
  } else if (view === 'keypad') {
    drawKeypadContent(ctx, s, px, py, pw, ph);
  } else if (view === 'journal') {
    drawJournalContent(ctx, s, px, py, pw, ph);
  }

  const btns = panelButtons(s);
  for (const b of btns) {
    if (b.action === 'close') continue;
    let bg = isParchment ? '#8b4513' : '#37474f';
    let hoverBg = isParchment ? '#a0522d' : '#455a64';
    let fg = '#fff';
    if (b.action === 'key-enter') {
      bg = '#1b5e20'; hoverBg = '#2e7d32';
    } else if (b.action === 'dial-latch' && s.drawerOpen) {
      bg = '#263238'; hoverBg = '#263238'; fg = '#90a4ae';
    }
    drawButton(ctx, { ...b, x: b.x + sx }, bg, hoverBg, fg);
  }
}

function drawButton(ctx, b, bg, hoverBg, fg) {
  ctx.fillStyle = bg;
  ctx.strokeStyle = fg === '#fff' ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = fg;
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2);
  ctx.textBaseline = 'alphabetic';
}

function drawChartContent(ctx, s, px, py, pw, ph) {
  ctx.strokeStyle = '#8b4513';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px + 100, py + 180);
  ctx.lineTo(px + 220, py + 140);
  ctx.lineTo(px + 320, py + 220);
  ctx.lineTo(px + 440, py + 160);
  ctx.stroke();

  const starsCoord = [
    [100, 180], [220, 140], [320, 220], [440, 160],
    [650, 180], [750, 140], [820, 230]
  ];
  for (const [sx, sy] of starsCoord) {
    ctx.fillStyle = '#5d4037';
    ctx.beginPath();
    ctx.arc(px + sx, py + sy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#d32f2f';
  ctx.beginPath();
  ctx.arc(px + 740, py + 220, 50, 0, Math.PI * 2);
  ctx.strokeStyle = '#d32f2f';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px + 740, py + 220, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px + 740, py + 220, 74, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = '50px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('☄', px + 740, py + 238);

  ctx.fillStyle = '#3e2723';
  ctx.font = '22px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('The comet is circled three times.', px + 60, py + 360);
  ctx.fillText('Set the brass dial to the comet mark.', px + 60, py + 400);

  if (s.mapTaken) {
    ctx.fillStyle = '#8d6e63';
    ctx.font = 'italic 20px sans-serif';
    ctx.fillText('[Star Map taken]', px + 60, py + 460);
  }
}

function drawDialContent(ctx, s, px, py, pw, ph) {
  const cx = px + pw / 2;
  const cy = py + 200;
  const radius = 90;

  ctx.strokeStyle = '#c8a050';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#111622';
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffd700';
  ctx.beginPath();
  ctx.moveTo(cx, cy - radius - 15);
  ctx.lineTo(cx - 8, cy - radius - 2);
  ctx.lineTo(cx + 8, cy - radius - 2);
  ctx.closePath();
  ctx.fill();

  const idx = s.dialIndex || 0;
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const gx = cx + Math.cos(angle) * (radius - 26);
    const gy = cy + Math.sin(angle) * (radius - 26);
    ctx.fillStyle = (i === idx) ? '#ffd700' : '#fef08a';
    ctx.font = '32px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(GLYPHS[i], gx, gy);
  }
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#ffd700';
  ctx.font = '64px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(GLYPHS[idx], cx, cy - 15);
  ctx.font = 'bold 22px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(NAMES[idx], cx, cy + 32);
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#ffd700';
  ctx.font = '16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Chart Hint: Comet glyph corresponds to the triple-circled comet on the star chart.', cx, py + 345);

  if (s.drawerOpen) {
    ctx.fillStyle = '#111622';
    ctx.strokeStyle = '#c8a050';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(px + 200, py + 430, pw - 400, 100, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffd700';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Open Drawer:', px + 220, py + 485);

    if (!s.crankTaken) {
      ctx.fillText('⚙ Brass Crank', px + 380, py + 485);
    }
    if (!s.lensTaken) {
      ctx.fillText('◎ Star Lens', px + 580, py + 485);
    }
  } else {
    ctx.fillStyle = '#b0bec5';
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('A locked drawer sits under the dial.', px + pw / 2, py + 460);
  }
}

function drawTelescopeContent(ctx, s, px, py, pw, ph) {
  const crankOk = s.crankInstalled;
  const lensOk = s.lensInstalled;
  const prismFound = hasItem(s, 'prism') || hasItem(s, 'lens') || s.lensInstalled || s.crankInstalled;

  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Star Prism Status: ${prismFound ? 'terpasang' : 'belum ditemukan'}`, px + pw / 2, py + 115);

  if (!crankOk || !lensOk) {
    ctx.strokeStyle = '#90a4ae';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(px + 200, py + 220);
    ctx.lineTo(px + 760, py + 220);
    ctx.lineTo(px + 760, py + 280);
    ctx.lineTo(px + 200, py + 280);
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = crankOk ? '#4caf50' : '#e53935';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(px + 350, py + 250, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = crankOk ? '#4caf50' : '#e53935';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(crankOk ? '✓' : '?', px + 350, py + 257);

    ctx.strokeStyle = lensOk ? '#4caf50' : '#e53935';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(px + 700, py + 250, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = lensOk ? '#4caf50' : '#e53935';
    ctx.fillText(lensOk ? '✓' : '?', px + 700, py + 257);

    ctx.fillStyle = '#ffd700';
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    let missing = [];
    if (!crankOk) missing.push('Brass Crank socket is empty.');
    if (!lensOk) missing.push('Eyepiece is missing Star Lens.');
    ctx.fillText(missing.join('   '), px + pw / 2, py + 360);
  } else {
    const cx = px + pw / 2;
    const cy = py + 200;
    const r = 110;

    ctx.fillStyle = '#050711';
    ctx.strokeStyle = '#c8a050';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const stars = [
      [cx - 110, cy - 20], [cx - 35, cy + 30], [cx + 35, cy - 30], [cx + 110, cy + 20]
    ];
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(stars[0][0], stars[0][1]);
    for (let i = 1; i < stars.length; i++) {
      ctx.lineTo(stars[i][0], stars[i][1]);
    }
    ctx.stroke();

    const clusterCounts = [4, 1, 7, 2];
    const clusterLabels = ['Cluster I', 'Cluster II', 'Cluster III', 'Cluster IV'];
    for (let i = 0; i < stars.length; i++) {
      const [sx, sy] = stars[i];
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 26, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffd700';
      ctx.beginPath();
      ctx.arc(sx, sy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, 14, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      const count = clusterCounts[i];
      for (let d = 0; d < count; d++) {
        ctx.beginPath();
        ctx.arc(sx + 18 + (d * 5), sy - 10 + (d % 2) * 8, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Large cluster number
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(count.toString(), sx, sy - 34);

      // Label
      ctx.fillStyle = '#93c5fd';
      ctx.font = '13px sans-serif';
      ctx.fillText(clusterLabels[i], sx, sy + 38);
    }

    ctx.fillStyle = '#a5d6a7';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Clusters: 4 · 1 · 7 · 2 (Calibrated & Labeled)', px + pw / 2, py + 360);
  }
}

function drawKeypadContent(ctx, s, px, py, pw, ph) {
  const cx = px + pw / 2;

  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LOCK 3: SKYLIGHT COMBINATION', cx, py + 105);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('Syarat Ganda: CODE 4172 + STAR PRISM', cx, py + 135);

  ctx.fillStyle = '#b0bec5';
  ctx.font = '16px sans-serif';
  ctx.fillText('Source: Telescope Star Clusters (4-1-7-2)', cx, py + 160);

  if (s.hatchOpen) {
    ctx.fillStyle = '#66bb6a';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Hatch open! Click the skylight to escape.', cx, py + 190);
  }

  const entry = (s.keypadEntry || '').padEnd(4, '·');
  ctx.fillStyle = '#111622';
  ctx.strokeStyle = '#c8a050';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - 140, py + 210, 280, 60, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 36px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(entry.split('').join(' '), cx, py + 253);
}

function drawJournalContent(ctx, s, px, py, pw, ph) {
  const foundIds = s.cluesFound || [];

  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'left';

  const startX1 = px + 40;
  const startX2 = px + pw / 2 + 20;
  let y1 = py + 115;
  let y2 = py + 115;

  for (let i = 0; i < 16; i++) {
    const clue = CLUES[i] || { id: `clue_${i}`, label: `Petunjuk ${i + 1}` };
    const found = foundIds.includes(clue.id) || (s.cluesFound && s.cluesFound.includes(i));
    const col = i < 8 ? 1 : 2;
    const x = col === 1 ? startX1 : startX2;
    const y = col === 1 ? y1 : y2;

    if (found) {
      ctx.fillStyle = '#1b5e20';
      ctx.fillText(`✓  ${clue.label}`, x, y);
    } else {
      ctx.fillStyle = '#8d6e63';
      ctx.fillText(`?  [ ??????? ] (samar)`, x, y);
    }

    if (col === 1) y1 += 28;
    else y2 += 28;
  }

  const lines = s.journal || [];
  if (lines.length > 0) {
    const lastLine = lines[lines.length - 1];
    ctx.fillStyle = '#3e2723';
    ctx.font = 'italic 15px sans-serif';
    ctx.fillText(`Latest Log: ${lastLine}`, px + 40, py + ph - 25);
  }
}
