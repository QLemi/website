(() => {
  const { entries, times, races } = window.WBC2_DATA;
  const { plan } = window.WBC2_PLANNER;
  const flags = window.WBC2_ARMY_FLAGS;
  const roster = races.filter(race => race.hq);
  const routes = new Map();
  const native = new Map();

  function nativeTech(race) {
    if (!native.has(race.id)) {
      const tech = Object.fromEntries(Object.entries(race.tech).map(([id, source]) =>
        [id, { ...source, options: source.options.filter(option => option.method !== 'capture') }]));
      native.set(race.id, { ...race, tech });
    }
    return native.get(race.id);
  }

  function unitRoute(race, code) {
    const key = race.id + '/' + code;
    if (!routes.has(key)) {
      const tech = nativeTech(race);
      let route = null;
      if (tech.tech[code]?.options.length) {
        try {
          route = plan(tech, code, 1, false);
        } catch {
          route = null;
        }
      }
      routes.set(key, route);
    }
    return routes.get(key);
  }

  const tierNames = ['I', 'II', 'III', 'IV', 'V'];
  function tier(race, code) {
    const route = unitRoute(race, code);
    if (!route) return null;
    const hq = tierNames.map((_, index) => race.hq + index);
    return 1 + Math.max(0, ...route.rows.map(row => hq.indexOf(row.id)));
  }

  function stats(race, code) {
    const base = entries[code]?.stats ?? {};
    return { ...base, 'Czas szkolenia (s)': times[race.id]?.[code] ?? base['Czas szkolenia (s)'] };
  }

  function unitRows() {
    return roster.flatMap(race => Object.entries(race.groups.units).map(([code, row]) => ({
      race, code, row, tier: tier(race, code), stats: stats(race, code)
    })));
  }

  function towerRows() {
    return roster.flatMap(race => Object.entries(race.groups.buildings).filter(([code, row]) =>
      !code.startsWith(race.hq) && (
        /\b(?:Wieża|Baszta)\b/iu.test(row.name) ||
        (row.kind === 'Obrona' && entries[code]?.stats?.['Zasięg pocisku'] > 0)
      )
    ).map(([code, row]) => ({ race, code, row, tier: tier(race, code), stats: entries[code].stats })));
  }

  const named = {
    AHIX: 'PPGU PRGU',
    AHDX: 'PKNI PPAL PGRA', AHEX: 'PKNI PPAL PGRA',
    ADSX: 'PMSG PMSR',
    AUBX: 'PZOM', AUJX: 'PTOM', AABA: 'PVAM',
    AUKX: 'PHAU PWAI PFP0 PFP1 PFP2', AUXX: 'PHAU PWAI PFP0 PFP1 PFP2',
    AULX: 'PTOR PFAL', AUAX: 'PTOR PFAL', AUMX: 'PSTA PLKG',
    ABIX: 'PHUN PTRK PSPE', ABGX: 'PBAR',
    ABCX: 'PHOM PHOR PREA PTRM', AAPE: 'PHOM PHOR PREA PTRM',
    AMIX: 'PTHA', AMMX: 'PSHA', AONX: 'PSHA',
    AAHA: 'PHAG', AOJX: 'PTHU', AOCX: 'PWF0 PWF1 PWF2 PRAB',
    AECX: 'PDK0 PDK1 PDK2', AEIX: 'PDWA', AEDX: 'PUNI',
    AEBX: 'PWSP', AWJX: 'PTHO PIRB PMIG', AWKX: 'PTHO PIRB PMIG',
    AKJX: 'PBLP PDAO', AKNX: 'PSO0 PSO1 PDAR',
    AFIX: 'PFBL', AFJX: 'PFBL', AEXX: 'PFFI', AAWY: 'PWYV',
    AASX: 'PAF0 PAF1', AAMX: 'PAF0 PAF1', AAGX: 'PBRO', AABX: 'PEPO',
    AAFB: 'PDBT', AVCX: 'PDWI',
  };

  function research(race, code) {
    const unit = stats(race, code);
    const flag = flags[code] ?? '';
    const species = flag[2];
    const projectile = unit['Pocisk (kod gry)'] ?? '';
    const melee = !projectile || code === 'AMIX';
    const infantry = flag[5] === 'I';
    const siege = race.groups.units[code].kind === 'Machina oblężnicza';
    const golem = ['AAIX', 'AAGX'].includes(code);
    const rules = [
      [true, 'PAR0 PAR1 PANT PTRN PRA0 PRA1 PRA2 PDS0 PDS1 PMAG PJIH PRG0 PRG1 PRG2 PRE0 PRE1 PRE2 PLO0 PLO1 PLO2 PLO3 PLO4 PLO5 PLO6 PLO7 PLO8'],
      [melee, 'PWE0 PWE1'],
      [melee || golem, 'PMIT'],
      [flag[5] === 'C', 'PWAR'],
      [/^P:EMA[01]$/.test(projectile), 'PFLE PBOW PFLA'],
      [flag[7] === 'M' || Boolean(projectile), 'PFSI'],
      [code === 'AWMX' || code === 'AASP' || code === 'AEEX', 'PBOM'],
      [Boolean(unit['Mana (pula / regeneracja w konfiguracji)']), 'PLI0 PLI1 PMR0 PMR1 PMR2'],
      [unit.Budowanie > 0, 'PENG'],
      [siege, 'PSIE PFOR'],
      [siege || golem, 'PSPP'],
      [golem, 'PSHT PIRO'],
      [infantry, 'PGLA PFAN'],
      [code === 'AOIX', 'PNOP'],
      [species === 'O', 'PCOW'],
      [species === 'M', 'PHAN PWIN PIR0 PIR1 PSH0 PSH1'],
      [species === 'F', 'PPA0 PPA1 PFKN PZE0 PZE1 PZE2'],
      [species === 'V', 'PBIN PCTH PIFU PSU0 PSU1 PIN0 PIN1 PGA0 PGA1'],
      [entries[code]?.help?.some(line => /przejmowa[ćc] budynki/i.test(line)), 'PHOC']
    ];
    const effects = new Set([named[code] ?? '', ...rules.filter(([matches]) => matches)
      .map(([, ids]) => ids)].join(' ').split(/\s+/));
    const requirements = new Set([
      ...(race.tech[code]?.requires ?? []),
      ...(unitRoute(race, code)?.rows.map(row => row.id) ?? [])
    ]);
    const results = Object.keys(race.groups.research).filter(id => effects.has(id) || requirements.has(id)).map(id => ({
      id, label: requirements.has(id) && effects.has(id) ? 'Premia i odblokowanie' :
        requirements.has(id) ? 'Na ścieżce odblokowania' : ['PWSP', 'PFAN', 'PGA0', 'PGA1'].includes(id) ? 'Efekt warunkowy' : 'Premia lub zdolność'
    }));
    if (race.groups.research.PDRU) results.push({ id: 'PDRU', label: 'Efekt po wypiciu' });
    return results;
  }

  window.WBC2_COMPARISON = { roster, tierNames, tier, unitRows, towerRows, research };
})();
