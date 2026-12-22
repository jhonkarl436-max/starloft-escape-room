export const W = 1280;
export const H = 720;
export const CODE = '4172';

export const GLYPHS = [
  { id: 'moon', name: 'Moon', symbol: '☾' },
  { id: 'comet', name: 'Comet', symbol: '☄' },
  { id: 'ring', name: 'Ring', symbol: '○' },
  { id: 'cross', name: 'Cross', symbol: '✚' },
  { id: 'triangle', name: 'Triangle', symbol: '△' },
  { id: 'wave', name: 'Wave', symbol: '〜' },
  { id: 'diamond', name: 'Diamond', symbol: '◆' },
  { id: 'sun', name: 'Sun', symbol: '☀' }
];

export const ITEMS = {
  crank: { id: 'crank', name: 'Brass Crank', icon: '⚙' },
  lens: { id: 'lens', name: 'Star Lens', icon: '◎' },
  map: { id: 'map', name: 'Star Map', icon: '✦' },
  candle: { id: 'candle', name: 'Wax Candle', icon: '🕯' },
  key: { id: 'key', name: 'Iron Key', icon: '🗝' },
  prism: { id: 'prism', name: 'Star Prism', icon: '❖' }
};

export const CLUES = [
  { id: 'chart', label: 'Comet Chart' },
  { id: 'dial', label: 'Comet Glyph' },
  { id: 'drawer', label: 'Brass Drawer' },
  { id: 'crank', label: 'Brass Crank' },
  { id: 'lens', label: 'Star Lens' },
  { id: 'code', label: 'Cluster Code 4-1-7-2' },
  { id: 'books', label: 'Candle in Books' },
  { id: 'globe', label: 'Globe Meridian' },
  { id: 'clock', label: 'Midnight Clock' },
  { id: 'rug', label: 'Key under Rug' },
  { id: 'keypad', label: 'Keypad 4172' },
  { id: 'hatch', label: 'Open Skylight' },
  { id: 'mural', label: 'Dawn Mural' },
  { id: 'astrolabe', label: 'Astrolabe Rings' },
  { id: 'prism', label: 'Star Prism' },
  { id: 'dawn', label: 'Dawn Glyph' }
];
CLUES.chart = CLUES[0];
CLUES.dial = CLUES[1];
CLUES.drawer = CLUES[2];
CLUES.crank = CLUES[3];
CLUES.lens = CLUES[4];
CLUES.code = CLUES[5];
CLUES.books = CLUES[6];
CLUES.globe = CLUES[7];
CLUES.clock = CLUES[8];
CLUES.rug = CLUES[9];
CLUES.keypad = CLUES[10];
CLUES.hatch = CLUES[11];
CLUES.mural = CLUES[12];
CLUES.astrolabe = CLUES[13];
CLUES.prism = CLUES[14];
CLUES.dawn = CLUES[15];

export const HOTSPOTS = [
  { id: 'books', x: 36, y: 118, w: 180, h: 262, label: 'Books' },
  { id: 'chart', x: 96, y: 392, w: 250, h: 96, label: 'Star Chart' },
  { id: 'dial', x: 428, y: 330, w: 128, h: 150, label: 'Star Dial' },
  { id: 'drawer', x: 420, y: 492, w: 144, h: 104, label: 'Drawer' },
  { id: 'telescope', x: 584, y: 286, w: 252, h: 322, label: 'Telescope' },
  { id: 'hatch', x: 852, y: 76, w: 300, h: 252, label: 'Skylight Hatch' },
  { id: 'keypad', x: 1168, y: 336, w: 84, h: 168, label: 'Keypad' },
  { id: 'globe', x: 1010, y: 438, w: 140, h: 172, label: 'Globe' },
  { id: 'clock', x: 250, y: 104, w: 96, h: 150, label: 'Clock' },
  { id: 'rug', x: 470, y: 612, w: 360, h: 26, label: 'Rug' },
  { id: 'mural', x: 36, y: 500, w: 110, h: 110, label: 'Dawn Mural' },
  { id: 'astrolabe', x: 160, y: 500, w: 120, h: 110, label: 'Astrolabe' },
  { id: 'cabinet', x: 850, y: 340, w: 140, h: 260, label: 'Iron Cabinet' },
  { id: 'orrery', x: 356, y: 250, w: 120, h: 150, label: 'Orrery' }
];

function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function clueCount(s) {
  return s && s.cluesFound ? s.cluesFound.length : 0;
}

export function addClue(s, id) {
  if (!s) return;
  if (!s.cluesFound) s.cluesFound = [];
  if (id && !s.cluesFound.includes(id)) {
    s.cluesFound.push(id);
  }
}

export function createState(shot = null, seed = 1) {
  const rng = mulberry32(seed || 1);
  const stars = [];
  for (let i = 0; i < 90; i++) {
    stars.push({
      x: 870 + rng() * 260,
      y: 90 + rng() * 210,
      r: 1 + rng() * 2.5,
      phase: rng() * Math.PI * 2
    });
  }

  const introMsg = 'Locked in the starloft. The skylight hatch is your way out.';
  const journalIntro = 'Awoken in the observatory attic. A locked skylight blocks the night sky.';

  const s = {
    shot,
    seed,
    time: 0,
    moves: 0,
    view: 'room',
    dialIndex: 5,
    drawerOpen: false,
    crankTaken: false,
    lensTaken: false,
    mapTaken: false,
    candleTaken: false,
    keyTaken: false,
    prismTaken: false,
    cabinetOpen: false,
    inventory: [],
    selected: null,
    crankInstalled: false,
    lensInstalled: false,
    codeSeen: false,
    keypadEntry: '',
    hatchOpen: false,
    escaped: false,
    message: introMsg,
    hintLevel: 0,
    examined: [],
    cluesFound: [],
    journal: [journalIntro],
    shake: 0,
    stars
  };

  if (shot === 'room') {
    s.inventory = ['crank', 'lens', 'map', 'candle', 'key', 'prism'];
    s.crankTaken = true;
    s.lensTaken = true;
    s.mapTaken = true;
    s.candleTaken = true;
    s.keyTaken = true;
    s.prismTaken = true;
    s.cabinetOpen = true;
    s.drawerOpen = true;
    s.dialIndex = 1;
    s.cluesFound = ['chart', 'dial', 'drawer', 'crank', 'lens', 'books', 'clock', 'mural', 'astrolabe', 'prism'];
    s.message = 'Lock 1 open - ready with the Star Prism.';
    s.time = 754;
    s.moves = 23;
  } else if (shot === 'dial') {
    s.view = 'dial';
    s.inventory = ['map'];
    s.mapTaken = true;
    s.cluesFound = ['chart'];
    s.dialIndex = 5;
    s.message = 'Star dial mechanism. Align the correct celestial body.';
    s.time = 412;
    s.moves = 14;
  } else if (shot === 'telescope') {
    s.view = 'telescope';
    s.inventory = ['map', 'candle', 'key', 'prism'];
    s.crankTaken = true;
    s.lensTaken = true;
    s.mapTaken = true;
    s.candleTaken = true;
    s.keyTaken = true;
    s.prismTaken = true;
    s.cabinetOpen = true;
    s.crankInstalled = true;
    s.lensInstalled = true;
    s.drawerOpen = true;
    s.dialIndex = 1;
    s.codeSeen = true;
    s.cluesFound = ['chart', 'dial', 'drawer', 'crank', 'lens', 'books', 'clock', 'code', 'rug', 'mural', 'astrolabe', 'prism', 'dawn'];
    s.journal.push('Constellation clusters: 4 · 1 · 7 · 2');
    s.message = 'Looking through the telescope into the star clusters with Star Prism.';
    s.time = 1120;
    s.moves = 31;
  } else if (shot === 'escape') {
    s.view = 'escape';
    s.escaped = true;
    s.hatchOpen = true;
    s.codeSeen = true;
    s.inventory = ['map', 'candle', 'key', 'prism'];
    s.crankTaken = true;
    s.lensTaken = true;
    s.mapTaken = true;
    s.candleTaken = true;
    s.keyTaken = true;
    s.prismTaken = true;
    s.cabinetOpen = true;
    s.crankInstalled = true;
    s.lensInstalled = true;
    s.drawerOpen = true;
    s.dialIndex = 1;
    s.cluesFound = ['chart', 'dial', 'drawer', 'crank', 'lens', 'code', 'books', 'globe', 'clock', 'rug', 'keypad', 'hatch', 'mural', 'astrolabe', 'prism', 'dawn'];
    s.journal.push('Constellation clusters: 4 · 1 · 7 · 2');
    s.message = 'Successfully escaped through the observatory skylight! Clues 16/16.';
    s.time = 1438;
    s.moves = 42;
  }

  return s;
}

export function objectiveOf(s) {
  if (!s.drawerOpen) return { index: 0, text: 'Lock 1 · Open the brass drawer' };
  if (!s.codeSeen) return { index: 1, text: 'Lock 2 · Aim the telescope' };
  if (!s.hatchOpen) return { index: 2, text: 'Lock 3 · Open the skylight hatch' };
  if (!s.escaped) return { index: 3, text: 'Escape through the skylight with Star Prism!' };
  return { index: 4, text: 'Escaped!' };
}

export function hintOf(s) {
  const obj = objectiveOf(s).index;
  const hints = [
    [
      'Check the star chart near the desk for celestial notes.',
      'The star dial on the desk requires setting the correct zodiac alignment.',
      'Align the star dial to the Comet symbol (☄) and pull the brass latch.'
    ],
    [
      'The telescope needs a brass crank to raise and a star lens to focus.',
      'Search the room for missing optical parts and examine mural, astrolabe, and orrery.',
      'Unlock the iron cabinet with the key to retrieve the Star Prism.'
    ],
    [
      'Through the telescope, the constellations spell out four numbers.',
      'Note the cluster counts: 4, 1, 7, and 2.',
      'Enter the 4-digit code (4172) into the brass keypad by the hatch.'
    ],
    [
      'The hatch is unlocked.',
      'Ensure you have installed / prepared the Star Prism from the iron-locked cabinet.',
      'Click the hatch to escape under the stars.'
    ],
    [
      'You have escaped the starloft!',
      'The observatory attic is behind you.',
      'Freedom under the stars.'
    ]
  ];
  const list = hints[obj] || hints[4];
  return list[s.hintLevel % list.length];
}

export function panelAction(s, action) {
  if (action === 'close') {
    if (s.escaped) return 'click';
    s.view = 'room';
    s.message = 'Returned to the observatory room.';
    return 'click';
  }

  if (action === 'dial-left') {
    s.dialIndex = (s.dialIndex - 1 + GLYPHS.length) % GLYPHS.length;
    s.moves++;
    s.message = `Dial turned to ${GLYPHS[s.dialIndex].name} (${GLYPHS[s.dialIndex].symbol}).`;
    return 'click';
  }

  if (action === 'dial-right') {
    s.dialIndex = (s.dialIndex + 1) % GLYPHS.length;
    s.moves++;
    s.message = `Dial turned to ${GLYPHS[s.dialIndex].name} (${GLYPHS[s.dialIndex].symbol}).`;
    return 'click';
  }

  if (action === 'dial-latch') {
    s.moves++;
    if (s.dialIndex === 1 && !s.drawerOpen) {
      s.drawerOpen = true;
      addClue(s, 'dial');
      addClue(s, 'drawer');
      const note = 'Star dial unlocked the brass desk drawer!';
      s.journal.push(note);
      s.message = note;
      return 'unlock';
    } else {
      s.message = 'The latch rattles. Wrong glyph alignment.';
      s.shake = 1;
      return 'error';
    }
  }

  if (action === 'take-crank') {
    if (!s.crankTaken) {
      s.crankTaken = true;
      s.inventory.push('crank');
      addClue(s, 'crank');
      s.moves++;
      s.message = 'Took the Brass Crank from the drawer.';
      return 'pickup';
    }
    return 'click';
  }

  if (action === 'take-lens') {
    if (!s.lensTaken) {
      s.lensTaken = true;
      s.inventory.push('lens');
      addClue(s, 'lens');
      s.moves++;
      s.message = 'Took the Star Lens from the drawer.';
      return 'pickup';
    }
    return 'click';
  }

  if (action === 'take-map') {
    if (!s.mapTaken) {
      s.mapTaken = true;
      s.inventory.push('map');
      s.moves++;
      s.message = 'Took the Star Map.';
      return 'pickup';
    }
    return 'click';
  }

  if (action === 'install-crank') {
    if (!s.crankInstalled && s.inventory.includes('crank')) {
      s.crankInstalled = true;
      s.inventory = s.inventory.filter(i => i !== 'crank');
      if (s.selected === 'crank') s.selected = null;
      s.moves++;
      s.message = 'Installed the Brass Crank onto the telescope base.';
      return 'unlock';
    }
    return 'click';
  }

  if (action === 'install-lens') {
    if (!s.lensInstalled && s.inventory.includes('lens')) {
      s.lensInstalled = true;
      s.inventory = s.inventory.filter(i => i !== 'lens');
      if (s.selected === 'lens') s.selected = null;
      s.moves++;
      s.message = 'Fitted the Star Lens into the telescope optical tube.';
      return 'unlock';
    }
    return 'click';
  }

  if (action === 'look') {
    s.moves++;
    if (s.crankInstalled && s.lensInstalled) {
      if (!s.codeSeen) {
        s.codeSeen = true;
        const clue = 'Constellation clusters: 4 · 1 · 7 · 2';
        s.journal.push(clue);
      }
      addClue(s, 'code');
      s.message = 'Peering through the lens... Constellation clusters reveal 4 · 1 · 7 · 2.';
      return 'unlock';
    } else {
      let missing = [];
      if (!s.crankInstalled) missing.push('crank');
      if (!s.lensInstalled) missing.push('lens');
      s.message = `The telescope is missing: ${missing.join(', ')}.`;
      s.shake = 1;
      return 'error';
    }
  }

  if (action.startsWith('key-') && action.length === 5) {
    const digit = action[4];
    if (s.keypadEntry.length < 4) {
      s.keypadEntry += digit;
      s.message = `Keypad: ${s.keypadEntry}`;
    }
    return 'click';
  }

  if (action === 'key-clear') {
    s.keypadEntry = '';
    s.message = 'Keypad cleared.';
    return 'click';
  }

  if (action === 'key-enter') {
    s.moves++;
    if (s.keypadEntry === CODE) {
      s.hatchOpen = true;
      s.view = 'room';
      addClue(s, 'keypad');
      addClue(s, 'hatch');
      const msg = 'Code accepted! The skylight hatch springs open.';
      s.journal.push(msg);
      s.message = msg;
      return 'unlock';
    } else {
      s.shake = 1;
      s.keypadEntry = '';
      s.message = 'Incorrect code. Access denied.';
      return 'error';
    }
  }

  if (action === 'escape') {
    if (s.hatchOpen) {
      if (s.inventory.includes('prism') || s.prismTaken) {
        s.escaped = true;
        s.view = 'escape';
        s.moves++;
        addClue(s, 'hatch');
        addClue(s, 'prism');
        const msg = 'Successfully escaped through the observatory skylight with the Star Prism! Clues 16/16.';
        s.journal.push(msg);
        s.message = msg;
        return 'escape';
      } else {
        s.message = 'Gagal kabur! Anda harus memasang Star Prism dari kabinet berkunci besi.';
        s.shake = 1;
        return 'error';
      }
    } else {
      s.message = 'The hatch is locked securely.';
      return 'error';
    }
  }

  if (action === 'restart') {
    const fresh = createState(null, s.seed + 1);
    Object.assign(s, fresh);
    s.message = 'Game restarted.';
    return 'click';
  }

  return 'click';
}

export function clickHotspot(s, id) {
  s.moves++;
  s.shake = 0;

  if (id === 'chart') {
    addClue(s, 'chart');
    if (!s.mapTaken) {
      s.mapTaken = true;
      s.inventory.push('map');
      s.journal.push('Examined the star chart and took the Star Map.');
    }
    s.view = 'chart';
    s.message = 'Examining star chart. Note the comet alignment symbol.';
    return 'click';
  }

  if (id === 'dial') {
    addClue(s, 'dial');
    s.view = 'dial';
    s.message = 'Examining the circular star dial mechanism.';
    return 'click';
  }

  if (id === 'drawer') {
    addClue(s, 'drawer');
    if (!s.drawerOpen) {
      s.message = 'The brass drawer is securely locked. Check the star dial.';
      s.shake = 1;
      return 'error';
    } else {
      let tookAny = false;
      if (!s.crankTaken) {
        s.crankTaken = true;
        s.inventory.push('crank');
        addClue(s, 'crank');
        tookAny = true;
      }
      if (!s.lensTaken) {
        s.lensTaken = true;
        s.inventory.push('lens');
        addClue(s, 'lens');
        tookAny = true;
      }
      if (tookAny) {
        s.message = 'Retrieved the Brass Crank and Star Lens from the open drawer.';
        return 'pickup';
      } else {
        s.message = 'The brass drawer is empty.';
        return 'click';
      }
    }
  }

  if (id === 'telescope') {
    if (s.selected) {
      if (s.selected === 'crank' && !s.crankInstalled) {
        return panelAction(s, 'install-crank');
      }
      if (s.selected === 'lens' && !s.lensInstalled) {
        return panelAction(s, 'install-lens');
      }
    }
    s.view = 'telescope';
    if (s.crankInstalled && s.lensInstalled) {
      addClue(s, 'code');
      s.message = 'Telescope is fully assembled and aimed at the night sky.';
    } else {
      s.message = 'The telescope is missing parts: ' + 
        (!s.crankInstalled ? 'crank ' : '') + (!s.lensInstalled ? 'lens' : '');
    }
    return 'click';
  }

  if (id === 'keypad') {
    if (s.hatchOpen) {
      s.message = 'The skylight hatch is already open!';
      return 'click';
    }
    s.view = 'keypad';
    s.message = 'A 4-digit brass keypad guards the skylight hatch.';
    return 'click';
  }

  if (id === 'hatch') {
    if (s.hatchOpen) {
      if (s.inventory.includes('prism') || s.prismTaken) {
        addClue(s, 'hatch');
        return panelAction(s, 'escape');
      } else {
        s.message = 'Gagal kabur! Anda harus memasang Star Prism dari kabinet berkunci besi.';
        s.shake = 1;
        return 'error';
      }
    } else {
      s.view = 'keypad';
      s.message = 'The skylight hatch is locked. Enter the 4-digit code.';
      return 'click';
    }
  }

  if (id === 'books') {
    if (!s.examined.includes('books')) s.examined.push('books');
    addClue(s, 'books');
    if (!s.candleTaken) {
      s.candleTaken = true;
      if (!s.inventory.includes('candle')) s.inventory.push('candle');
      const msg = 'Found a Wax Candle hidden in the books!';
      s.journal.push(msg);
      s.message = msg;
      return 'pickup';
    }
    s.message = 'Dusty astronomical folios and star catalogues line the shelf.';
    if (!s.journal.includes('Checked astronomical library.')) {
      s.journal.push('Checked astronomical library.');
    }
    return 'click';
  }

  if (id === 'globe') {
    if (!s.examined.includes('globe')) s.examined.push('globe');
    addClue(s, 'globe');
    s.message = 'An ornate celestial globe rotates smoothly on brass gimbals.';
    if (!s.journal.includes('Rotated celestial globe.')) {
      s.journal.push('Rotated celestial globe.');
    }
    return 'click';
  }

  if (id === 'clock') {
    if (!s.examined.includes('clock')) s.examined.push('clock');
    addClue(s, 'clock');
    s.message = 'An antique pendulum clock ticks steadily, frozen at midnight.';
    if (!s.journal.includes('Observed pendulum clock.')) {
      s.journal.push('Observed pendulum clock.');
    }
    return 'click';
  }

  if (id === 'rug') {
    if (!s.examined.includes('rug')) s.examined.push('rug');
    addClue(s, 'rug');
    if (!s.keyTaken) {
      s.keyTaken = true;
      if (!s.inventory.includes('key')) s.inventory.push('key');
      const msg = 'Lifted the Persian rug and found an Iron Key!';
      s.journal.push(msg);
      s.message = msg;
      return 'pickup';
    }
    s.message = 'A worn Persian rug resting on creaking wooden floorboards.';
    if (!s.journal.includes('Inspected floor rug.')) {
      s.journal.push('Inspected floor rug.');
    }
    return 'click';
  }

  if (id === 'mural') {
    if (!s.examined.includes('mural')) s.examined.push('mural');
    addClue(s, 'mural');
    const msg = 'Examined the Dawn Mural.';
    if (!s.journal.includes(msg)) s.journal.push(msg);
    s.message = 'Examined the Dawn Mural depicting ancient stellar alignment.';
    return 'click';
  }

  if (id === 'astrolabe') {
    if (!s.examined.includes('astrolabe')) s.examined.push('astrolabe');
    addClue(s, 'astrolabe');
    const msg = 'Inspected the Astrolabe Rings.';
    if (!s.journal.includes(msg)) s.journal.push(msg);
    s.message = 'Inspected the Astrolabe Rings. Celestial circles align with dawn.';
    return 'click';
  }

  if (id === 'cabinet') {
    if (!s.examined.includes('cabinet')) s.examined.push('cabinet');
    if (s.inventory.includes('key') || s.keyTaken) {
      s.cabinetOpen = true;
      addClue(s, 'prism');
      if (!s.prismTaken) {
        s.prismTaken = true;
        if (!s.inventory.includes('prism')) s.inventory.push('prism');
        const msg = 'Unlocked the iron-locked cabinet and retrieved the Star Prism!';
        s.journal.push(msg);
        s.message = msg;
        return 'pickup';
      }
      s.message = 'The iron-locked cabinet is open. Star Prism taken.';
      return 'click';
    } else {
      s.message = 'Kabinet terkunci besi. Anda memerlukan kunci untuk membukanya.';
      s.shake = 1;
      return 'error';
    }
  }

  if (id === 'orrery') {
    if (!s.examined.includes('orrery')) s.examined.push('orrery');
    if (s.inventory.includes('candle') || s.candleTaken) {
      addClue(s, 'dawn');
      const msg = 'Illuminated the orrery with the candle, revealing the Dawn Glyph.';
      if (!s.journal.includes(msg)) s.journal.push(msg);
      s.message = 'The candle illuminates the orrery, revealing the Dawn Glyph.';
    } else {
      s.message = 'Ruangan terlalu gelap. Anda harus mencari cahaya terlebih dahulu.';
      s.shake = 1;
      return 'error';
    }
    return 'click';
  }

  return 'click';
}
