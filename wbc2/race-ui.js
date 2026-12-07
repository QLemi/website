(() => {
  const assets = window.WBC2_ASSETS;
  const icons = {
    units: '<path d="m14 4 6 0v6L9 21l-5-5L14 4ZM3 21l3-3M5 11l8 8"/>',
    buildings: '<path d="M3 21h18V9h-5V3H8v6H3v12Zm9 0v-6m-2-9h4M6 12h1m10 0h1"/>',
    research: '<path d="M12 5c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V3c-3-1-7-1-10 2Zm0 0v15M5 8h4m6 0h4M5 12h4m6 0h4"/>',
    weapons: '<path d="m14 4 6 0v6L9 21l-5-5L14 4ZM3 21l3-3M5 11l8 8"/>',
    shield: '<path d="m12 2 9 4v6c0 5-6 8-9 10-4-2-9-5-9-10V6l9-4Zm0 4v11m-4-6h8"/>',
    horse: '<path d="M6 20h13v-3h-5l4-7-4-5V2l-4 3-6 6 3 3 4-2-5 5v3Zm6-12h1"/>',
    bow: '<path d="M5 3c12-1 17 4 16 16L5 3Zm1 15L19 5m-6 0h6v6M4 20l5-1-4-4-1 5Z"/>',
    trade: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
    fire: '<path d="M12 2c1 6-7 8-7 14a7 7 0 0 0 14 0c0-3-1-5-3-7 0 4-2 4-2 4 2-5 0-8-2-11Z"/>',
    hammer: '<path d="m4 20 9-9m-2-2 4 4 5-5-4-4H9l-3 3 5 2Zm-9 13 3-3"/>',
    faith: '<path d="M12 2v20M5 9h14m-7-5 2 5-2 5-2-5 2-5Z"/>',
    magic: '<path d="m12 2 2 7 7 3-7 2-2 8-2-8-7-2 7-3 2-7Z"/>',
    gold: '<circle cx="12" cy="12" r="8"/><path d="M14 8h-3a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-3m2-10v12"/>',
    metal: '<path d="M7 6h10l4 7-3 4H6l-3-4 4-7Zm-4 7h18m-14-7-1 7"/>',
    stone: '<path d="m2 16 3-7 6-4 7 2 4 9-6 3H7l-5-3Zm3-7 7 3 6-5m-6 5 4 7"/>',
    crystal: '<path d="m12 2 7 7-3 10-4 3-4-3L5 9l7-7Zm0 0v20M5 9l7 3 7-3"/>',
    health: '<path d="M12 21 3 12C-1 7 5 1 10 6l2 2 2-2c5-5 11 1 7 6l-9 9Z"/>',
    speed: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
    overview: '<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
    development: '<path d="M4 4h5v5H4zm11 11h5v5h-5zm-11 0h5v5H4zm2.5-6v6m2.5 2.5h6"/>',
    economy: '<path d="M4 20V4m0 16h17M8 16v-5m5 5V7m5 9V4"/>'
  };
  const crest = { BKP: 'shield', BPSM: 'weapons', BPSB: 'horse', BPAC: 'bow', BPMA: 'trade', BPCA: 'faith', BPLI: 'magic' };

  const upgradeIcons = {
    PPGU: 'shield', PRGU: 'shield', PWE0: 'weapons', PWE1: 'weapons', PAR0: 'shield', PAR1: 'shield',
    PWAR: 'horse', PFLE: 'bow', PBOW: 'bow', PFLA: 'fire', PIB0: 'gold', PIB1: 'gold', PIB2: 'gold',
    PTRA: 'trade', PHOC: 'faith', PKNI: 'horse', PROD: 'faith', PPAL: 'weapons', PGRA: 'shield',
    PHOL: 'research', PLI0: 'magic', PLI1: 'magic', PSPR: 'research', PARR: 'research'
  };

  function icon(name, className = '') {
    return '<svg class="wbc-icon ' + className + '" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' +
      (icons[name] ?? icons.research) + '</svg>';
  }

  function artPath(code, { race, group, command } = {}) {
    const researchIcon = assets.research[race]?.[code];
    if (group === 'research' || (command && researchIcon)) return researchIcon;
    return assets.art[code];
  }

  function art(code, options = {}) {
    const { large, eager, group, source, command } = options;
    const path = artPath(code, options);
    if (!path) {
      return '<span class="wbc-emblem">' + icon(upgradeIcons[code] ?? crest[source] ?? crest[source?.slice(0, 3)] ?? group) + '</span>';
    }
    const isResearchIcon = group === 'research' || (command && path === assets.research[options.race]?.[code]);
    const classes = 'wbc-art' + (large ? ' large' : '') + (isResearchIcon ? ' wbc-research-art' : '');
    return '<img class="' + classes + '" src="' + path +
      '" alt="" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
  }

  window.WBC2_RACE_UI = { art, artPath, icon };
})();
