export function uiButtons(s) {
  s = s || {};
  const clues = typeof s.cluesFound === 'number' ? s.cluesFound : (Array.isArray(s.cluesFound) ? s.cluesFound.length : (s.clueCount || 0));
  const buttons = [];
  for (let i = 0; i < 6; i++) {
    buttons.push({
      action: `slot-${i}`,
      x: 112 + i * 80,
      y: 632,
      w: 72,
      h: 76,
      label: `Slot ${i + 1}`
    });
  }
  buttons.push({
    action: 'hint',
    x: 608,
    y: 632,
    w: 110,
    h: 76,
    label: 'HINT'
  });
  buttons.push({
    action: 'journal',
    x: 726,
    y: 632,
    w: 136,
    h: 76,
    label: `JOURNAL ${clues}/16`
  });
  return buttons;
}

const ITEM_MAP = {
  crank: { id: 'crank', name: 'Brass Crank', icon: '⚙' },
  'brass-crank': { id: 'brass-crank', name: 'Brass Crank', icon: '⚙' },
  lens: { id: 'lens', name: 'Star Lens', icon: '◎' },
  'star-lens': { id: 'star-lens', name: 'Star Lens', icon: '◎' },
  map: { id: 'map', name: 'Star Map', icon: '✦' },
  'star-map': { id: 'star-map', name: 'Star Map', icon: '✦' },
  candle: { id: 'candle', name: 'Wax Candle', icon: '🕯' },
  'wax-candle': { id: 'wax-candle', name: 'Wax Candle', icon: '🕯' },
  key: { id: 'key', name: 'Iron Key', icon: '🔑' },
  'iron-key': { id: 'iron-key', name: 'Iron Key', icon: '🔑' },
  prism: { id: 'prism', name: 'Star Prism', icon: '△' },
  'star-prism': { id: 'star-prism', name: 'Star Prism', icon: '△' }
};

function getItemInfo(itemEntry) {
  if (!itemEntry) return null;
  let id = typeof itemEntry === 'string' ? itemEntry : (itemEntry.id || itemEntry.name || '');
  let name = typeof itemEntry === 'object' ? (itemEntry.name || itemEntry.id) : itemEntry;
  let icon = typeof itemEntry === 'object' ? itemEntry.icon : undefined;
  
  const lower = String(id).toLowerCase();
  if (ITEM_MAP[lower]) {
    return ITEM_MAP[lower];
  }
  if (lower.includes('prism') || lower.includes('star-prism')) {
    return { id: 'prism', name: 'Star Prism', icon: '△' };
  }
  if (lower.includes('candle') || lower.includes('wax')) {
    return { id: 'candle', name: 'Wax Candle', icon: '🕯' };
  }
  if (lower.includes('key') || lower.includes('iron')) {
    return { id: 'key', name: 'Iron Key', icon: '🔑' };
  }
  if (lower.includes('crank') || lower.includes('brass')) {
    return { id: 'crank', name: 'Brass Crank', icon: '⚙' };
  }
  if (lower.includes('lens')) {
    return { id: 'lens', name: 'Star Lens', icon: '◎' };
  }
  if (lower.includes('map')) {
    return { id: 'map', name: 'Star Map', icon: '✦' };
  }
  return { id, name: name || id, icon: icon || '✦' };
}

export function drawUI(ctx, s, t) {
  s = s || {};
  const inventory = s.inventory || [];
  const locks = typeof s.locksDone === 'number' ? s.locksDone : (s.locks || (s.hatchOpen ? 3 : 0));
  const clues = typeof s.cluesFound === 'number' ? s.cluesFound : (Array.isArray(s.cluesFound) ? s.cluesFound.length : (s.clueCount || 0));
  const hotspots = typeof s.hotspots === 'number' ? s.hotspots : 14;
  
  const objectiveText = s.objectiveText || '';
  const message = s.message || '';
  const selected = s.selected;

  ctx.save();

  // Top HUD bar (y 0..60, dark translucent high contrast)
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fillRect(0, 0, 1280, 60);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.lineTo(1280, 60);
  ctx.stroke();

  // Title 'STARLOFT' left bold 24px
  ctx.fillStyle = '#ffd700';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('STARLOFT', 20, 30);

  // Depth strip large readable: "LOCKS n/3 - CLUES n/16 - HOTSPOTS 14"
  const depthText = `LOCKS ${locks}/3 - CLUES ${clues}/16 - HOTSPOTS ${hotspots}`;
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(depthText, 540, 30);

  // Right timer & moves
  const timeSec = Math.floor(s.time || 0);
  const mm = String(Math.floor(timeSec / 60)).padStart(2, '0');
  const ss = String(timeSec % 60).padStart(2, '0');
  const moves = s.moves || 0;
  const rightText = `⏱ ${mm}:${ss}  Moves ${moves}`;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '14px sans-serif';
  ctx.fillText(rightText, 1260, 30);

  // Bottom bar (y 624..720 dark wood)
  ctx.fillStyle = '#1e1915';
  ctx.fillRect(0, 624, 1280, 96);
  ctx.strokeStyle = '#5a4531';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 624);
  ctx.lineTo(1280, 624);
  ctx.stroke();

  // 'INVENTORY' label horizontal readable at left of bottom bar
  ctx.fillStyle = '#bfa181';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 20, 672);

  ctx.strokeStyle = '#3d3126';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(104, 632);
  ctx.lineTo(104, 712);
  ctx.stroke();

  // 6 inventory slots and buttons
  const buttons = uiButtons(s);
  const slotButtons = buttons.slice(0, 6);

  slotButtons.forEach((btn, i) => {
    const itemEntry = inventory[i];
    const item = getItemInfo(itemEntry);

    const isSelected = selected !== undefined && selected !== null && (
      selected === i ||
      selected === (item && item.id) ||
      (typeof selected === 'object' && selected.id === (item && item.id))
    );

    ctx.save();
    ctx.fillStyle = isSelected ? '#2a241b' : '#14110e';
    ctx.fillRect(btn.x, btn.y, btn.w, btn.h);

    if (item) {
      ctx.strokeStyle = isSelected ? '#ffd700' : '#8c6d48';
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);

      // Check if Star Prism for glowing effect
      const isPrism = item.id === 'prism' || item.id === 'star-prism' || item.name.toLowerCase().includes('prism');
      if (isPrism) {
        ctx.shadowColor = '#00ffff';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#ffffff';
      } else {
        ctx.fillStyle = '#fef08a';
      }

      ctx.font = '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.icon || '✦', btn.x + btn.w / 2, btn.y + 22);

      ctx.fillStyle = '#f1f5f9';
      ctx.font = '11px sans-serif';
      ctx.textBaseline = 'middle';
      const words = item.name.split(' ');
      const line1 = words[0] || '';
      const line2 = words[1] || '';
      if (line2) {
        ctx.fillText(line1, btn.x + btn.w / 2, btn.y + 44);
        ctx.fillText(line2, btn.x + btn.w / 2, btn.y + 58);
      } else {
        ctx.fillText(line1, btn.x + btn.w / 2, btn.y + 51);
      }
    } else {
      // Empty slot with faint dashed border
      ctx.strokeStyle = '#4a3c2c';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);
      ctx.setLineDash([]);

      ctx.fillStyle = '#3a2e20';
      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('·', btn.x + btn.w / 2, btn.y + btn.h / 2);
    }

    if (isSelected) {
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('SEL', btn.x + btn.w - 4, btn.y + 4);
    }

    ctx.restore();
  });

  // HINT and JOURNAL buttons
  const hintBtn = buttons.find(b => b.action === 'hint') || buttons[6];
  const journalBtn = buttons.find(b => b.action === 'journal') || buttons[7];

  [hintBtn, journalBtn].forEach((btn, idx) => {
    const isHint = idx === 0;
    ctx.save();
    ctx.fillStyle = '#26201a';
    ctx.fillRect(btn.x, btn.y, btn.w, btn.h);
    ctx.strokeStyle = '#8c6d48';
    ctx.lineWidth = 2;
    ctx.strokeRect(btn.x, btn.y, btn.w, btn.h);

    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (isHint) {
      ctx.fillText('?', btn.x + 18, btn.y + btn.h / 2);
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(btn.label, btn.x + 34, btn.y + btn.h / 2);
    } else {
      ctx.fillText('☰', btn.x + 16, btn.y + btn.h / 2);
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(btn.label, btn.x + 30, btn.y + btn.h / 2);
    }
    ctx.restore();
  });

  // Selection prompt info text
  if (selected !== undefined && selected !== null) {
    let selectedName = selected;
    if (typeof selected === 'number') {
      const itm = inventory[selected];
      const info = getItemInfo(itm);
      if (info) selectedName = info.name;
    } else if (typeof selected === 'object') {
      selectedName = selected.name || selected.id;
    } else if (ITEM_MAP[selected]) {
      selectedName = ITEM_MAP[selected].name;
    }
    ctx.save();
    ctx.fillStyle = '#fef08a';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`Selected: ${selectedName} — click target to use`, 875, 622);
    ctx.restore();
  }

  // Narrow toast message box (does not cover inventory)
  if (message && s.view === 'room') {
    ctx.save();
    ctx.font = '16px sans-serif';
    const words = message.split(' ');
    const lines = [];
    let currentLine = '';
    const maxWidth = 560;

    for (let i = 0; i < words.length; i++) {
      const testLine = currentLine ? currentLine + ' ' + words[i] : words[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    if (lines.length > 2) lines.length = 2;

    const boxHeight = lines.length * 20 + 12;
    const boxY = 560 - boxHeight;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(24, boxY, 600, boxHeight, 6);
    } else {
      ctx.rect(24, boxY, 600, boxHeight);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.textBaseline = 'top';
    lines.forEach((line, idx) => {
      ctx.fillText(line, 24 + 14, boxY + 6 + idx * 20);
    });
    ctx.restore();
  }

  ctx.restore();
}
