import {createState, objectiveOf, hintOf, clickHotspot, panelAction, HOTSPOTS, W, H, CLUES, clueCount} from './state.js';
import {drawRoom} from './room.js';
import {drawPanel, panelButtons} from './panels.js';
import {drawUI, uiButtons} from './ui.js';
import {beep, startAmbience} from './audio.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const seedParam = params.get('seed');
const seed = seedParam ? parseInt(seedParam, 10) : 1;

const s = createState(shot, seed);
if (shot) s.shotMode = true;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W;
canvas.height = H;

function resizeCanvas() {
  const ww = window.innerWidth;
  const wh = window.innerHeight;
  const scale = Math.min(ww / W, wh / H);
  canvas.style.width = (W * scale) + 'px';
  canvas.style.height = (H * scale) + 'px';
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let lastTime = performance.now();
let lastObjIndex = objectiveOf(s).index;
let lastProgressTime = performance.now();
let startedAudio = false;

function handleInteraction() {
  if (!startedAudio) {
    startedAudio = true;
    startAmbience();
  }
}

function getClickCoords(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = W / rect.width;
  const scaleY = H / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY
  };
}

canvas.addEventListener('pointerdown', (e) => {
  handleInteraction();
  const {x, y} = getClickCoords(e);
  
  const buttons = uiButtons(s);
  let clickedUiBtn = null;

  for (const btn of buttons) {
    if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) {
      clickedUiBtn = btn.action;
      break;
    }
  }

  if (clickedUiBtn) {
    if (clickedUiBtn.startsWith('slot-')) {
      const slotIndex = parseInt(clickedUiBtn.replace('slot-', ''), 10);
      const item = s.inventory[slotIndex];
      if (item) {
        const itemId = typeof item === 'string' ? item : (item.id || item.name);
        s.selected = s.selected === itemId ? null : itemId;
        s.message = s.selected ? `Selected ${itemId}.` : 'Deselected item.';
      } else {
        s.selected = null;
        s.message = 'Empty slot.';
      }
      beep('click');
    } else if (clickedUiBtn === 'hint') {
      const elapsed = (performance.now() - lastProgressTime) / 1000;
      if (shot || elapsed >= 45) {
        s.message = 'Hint: ' + hintOf(s);
        s.hintLevel = Math.min(2, s.hintLevel + 1);
      } else {
        const rem = Math.ceil(45 - elapsed);
        s.message = `Hint available in ${rem}s (stuck for 45s).`;
      }
      beep('click');
    } else if (clickedUiBtn === 'journal') {
      s.view = s.view === 'journal' ? 'room' : 'journal';
      beep('click');
    }
    updateStatus();
    return;
  }

  if (s.view !== 'room') {
    const pBtns = panelButtons(s);
    let clickedPanelAction = null;
    for (const b of pBtns) {
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        clickedPanelAction = b.action;
        break;
      }
    }
    if (clickedPanelAction) {
      const ev = panelAction(s, clickedPanelAction);
      beep(ev || 'click');
      updateStatus();
      return;
    }
  } else {
    let clickedHotspotId = null;
    for (const h of HOTSPOTS) {
      if (h.x <= x && x <= h.x + h.w && h.y <= y && y <= h.y + h.h) {
        clickedHotspotId = h.id;
      }
    }
    if (clickedHotspotId) {
      const ev = clickHotspot(s, clickedHotspotId);
      beep(ev || 'click');
      updateStatus();
    }
  }
});

window.addEventListener('keydown', (e) => {
  handleInteraction();
  if (e.key === 'Escape') {
    const ev = panelAction(s, 'close');
    beep(ev || 'click');
  } else if (s.view === 'keypad' || s.view === 'dial' || s.view === 'panel') {
    if (e.key >= '0' && e.key <= '9') {
      const ev = panelAction(s, 'key-' + e.key);
      beep(ev || 'click');
    } else if (e.key === 'Backspace') {
      const ev = panelAction(s, 'key-clear');
      beep(ev || 'click');
    } else if (e.key === 'Enter') {
      const ev = panelAction(s, 'key-enter');
      beep(ev || 'click');
    }
  }
  if (e.key === 'j' || e.key === 'J') {
    s.view = s.view === 'journal' ? 'room' : 'journal';
    beep('click');
  } else if (e.key === 'h' || e.key === 'H') {
    const elapsed = (performance.now() - lastProgressTime) / 1000;
    if (shot || elapsed >= 45) {
      s.message = 'Hint: ' + hintOf(s);
      s.hintLevel = Math.min(2, s.hintLevel + 1);
    } else {
      const rem = Math.ceil(45 - elapsed);
      s.message = `Hint available in ${rem}s (stuck for 45s).`;
    }
    beep('click');
  }
  updateStatus();
});

function updateStatus() {
  const obj = objectiveOf(s);
  const statusEl = document.getElementById('status');
  if (statusEl) {
    statusEl.textContent = `Objective: ${obj.text} | Status: ${s.message || ''}`;
  }
}

function frame(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  const obj = objectiveOf(s);
  s.objectiveText = obj.text;
  s.locksDone = Math.min(3, Math.max(0, obj.index));

  if (obj.index !== lastObjIndex) {
    s.hintLevel = 0;
    lastObjIndex = obj.index;
    lastProgressTime = now;
  }

  let t;
  if (shot) {
    t = 2.5;
  } else {
    t = now / 1000;
    if (!s.escaped && !shot && !s.shot) {
      s.time = (s.time || 0) + dt;
    }
    if (s.shake > 0) {
      s.shake = Math.max(0, s.shake - dt * 2);
    }
  }

  ctx.clearRect(0, 0, W, H);
  drawRoom(ctx, s, t);
  if (s.view !== 'room') {
    drawPanel(ctx, s, t);
  }
  drawUI(ctx, s, t);

  updateStatus();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
