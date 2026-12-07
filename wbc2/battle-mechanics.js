(() => {
  const { entries } = window.WBC2_DATA;
  const unitFlags = window.WBC2_ARMY_FLAGS;
  const statuses = {
    awe: ['Respekt', 30, 'Zmniejsza szybkość o połowę i blokuje atak dystansowy.'],
    fear: ['Trwoga', 45, 'Zmniejsza obrażenia o połowę i szybkość o 4.'],
    terror: ['Terror', 15, 'Zmusza do ucieczki i zmniejsza szybkość o 2.'],
    chaos: ['Chaos', 30, 'Wyłącza dodatnie premie i obniża pancerz do zera.'],
    poison: ['Trucizna', 600, 'Stopniowo obniża zdrowie do 1/8 maksymalnej wartości.'],
    disease: ['Zaraza', 600, 'Wstrzymuje regenerację zdrowia i stopniowo obniża Walkę oraz szybkość do 1.']
  };
  const statusSources = {
    awe: ['AAAR', 'AEDX', 'AVIX'],
    fear: ['AAEA', 'AAEE', 'AAEF', 'AAEW', 'AMGX', 'AOGX', 'AUGX', 'AWJX', 'AWKX'],
    terror: ['AADR', 'AADU', 'ATAX', 'ATBX', 'ATDX', 'ATEX', 'ATFX', 'ATHX', 'ATKX', 'ATMX', 'ATOX', 'ATUX', 'ATVX', 'ATWX'],
    chaos: ['AADE', 'AUAX', 'AULX'],
    poison: ['AAHA', 'AKJX', 'AKKX', 'AKMX', 'AOBX', 'AVBX'],
    disease: ['AOSX', 'AUBX']
  };

  function conditions(code, upgrades) {
    const inflicts = Object.keys(statuses).filter(status => statusSources[status].includes(code));
    if (code === 'AOCX' && upgrades?.has('PRAB')) inflicts.push('disease');
    const immunity = unitFlags[code]?.[2] === 'U' ? ['awe', 'fear', 'terror', 'chaos'] : [];
    return { inflicts, immunity, conditional: code === 'AOCX' && !upgrades?.has('PRAB') ? ['disease'] : [] };
  }

  const garrisonTypes = {
    infantry: { name: 'Podstawowa piechota', combat: 3, speed: 1, damage: 0, range: 0 },
    elite: { name: 'Zaawansowana piechota', combat: 6, speed: 2, damage: 0, range: 0 },
    ranged: { name: 'Podstawowa jednostka strzelająca', combat: 0, speed: 0, damage: 10, range: 1 },
    caster: { name: 'Zaawansowany strzelec lub mag', combat: 0, speed: 0, damage: 20, range: 1 }
  };
  function garrisonBonus(slots) {
    const result = { combat: 0, speed: 0, damage: 0, range: 0 };
    for (const id of slots.slice(0, 4)) {
      if (!Object.hasOwn(garrisonTypes, id)) continue;
      for (const field of Object.keys(result)) result[field] += garrisonTypes[id][field];
    }
    return result;
  }

  function targetEligibility(attacker, defender) {
    const lines = entries[attacker].help ?? [];
    if (!entries[defender].unit) {
      return lines.some(line => /(?:tylko|wyłącznie) przeciwko (?:celom|jednostkom) powietrznym/i.test(line)) ? false : true;
    }
    const airborne = ['A', 'F'].includes(unitFlags[defender]?.[4]) ||
      ['Latający', 'Unoszący się'].includes(entries[defender].stats?.Ruch);
    if (lines.some(line => /(?:tylko|wyłącznie) przeciwko (?:celom|jednostkom) (?:naziemnym|lądowym)|nie może atakować jednostek latających/i.test(line))) {
      return !airborne;
    }
    if (lines.some(line => /(?:tylko|wyłącznie) przeciwko (?:budynkom i innym )?(?:celom|jednostkom) (?:powietrznym|latającym)/i.test(line))) {
      return airborne;
    }
    if (lines.some(line => /przeciwko (?:celom|jednostkom) naziemnym i (?:powietrznym|latającym)/i.test(line))) return true;
    return airborne ? null : true;
  }

  function matchupBonus(attacker, defender) {
    const target = entries[defender];
    const alignment = target.stats?.Charakter;
    if (attacker === 'AAAR' && alignment === 'Zły') return [2, 'Archon zadaje złym jednostkom podwójne obrażenia.'];
    if (attacker === 'AADE' && alignment === 'Dobry') return [2, 'Demon zadaje dobrym jednostkom podwójne obrażenia.'];
    if (!target.unit && (attacker === 'AAEE' || entries[attacker].english === 'Battering Ram')) {
      return [4, 'Czterokrotne obrażenia przeciw budynkom.'];
    }
    return [1, ''];
  }

  const titans = new Set(['ATAX', 'ATBX', 'ATDX', 'ATEX', 'ATFX', 'ATHX', 'ATKX', 'ATMX', 'ATOX', 'ATUX', 'ATVX', 'ATWX']);
  const areaAttacks = new Set(['AADR', 'AADU', 'AOGX', 'ASBC', 'ASCA', 'ASGS', 'ATAX', 'ATBX', 'ATVX']);
  const multipleTargets = new Set(['AAEA', 'AFGX', 'AVDX']);
  const piercingShots = new Set(['ADNX', 'ABIX']);
  const missileResistant = new Set(['AUIX', 'AUCX', 'ADGX', 'ADSX']);
  const missileResistance = code => missileResistant.has(code) ?
    'Podręcznik podaje odporność na zwykłe pociski. Dokładny zakres działania wymaga potwierdzenia.' : '';

  function specialAttack(code) {
    const effects = [];
    if (areaAttacks.has(code)) effects.push('Atak zadaje obrażenia obszarowe.');
    if (multipleTargets.has(code)) effects.push('Jeden atak może dosięgnąć kilku celów.');
    if (piercingShots.has(code)) effects.push('Pocisk może przebić cel i trafić jednostki za nim.');
    if (code === 'ASSC') effects.push('Może wystrzelić kilka bełtów.');
    if (code === 'AASX') effects.push('Eksplozja przy kontakcie zadaje 40 punktów obrażeń obszarowych.');
    if (titans.has(code)) effects.push('Atak ignoruje pancerz celu.');
    if (code === 'AMGX') effects.push('Atak przebija pancerz celu.');
    return effects;
  }

  function specialEffects(code) {
    const effects = [];
    if (titans.has(code)) effects.push('Po śmierci rani pobliskie jednostki obu stron.');
    if (code === 'AWKX') effects.push('Po śmierci powstają dwa Treanty.');
    if (code === 'ASGS') effects.push('Wystrzelony goblin ma szansę przeżyć i wrócić do walki.');
    if (code === 'AUKX' || code === 'AUXX') effects.push('Po zabiciu jednostki przejmuje jej PD i dostaje także zwykłe PD za zabójstwo. Dotyczy też bohaterów.');
    if (code === 'AHGB') effects.push('Otrzymuje 5 many za każdą zabitą jednostkę wroga.');
    if (code === 'AAHA') effects.push('Wysysa manę z wrogich magów.');
    return effects;
  }
  const spellProducts = {
    '13': ['AUIX'], '14': ['AUBX'], '16': ['BMBP'], '17': ['AUJX'], '20': ['AUIX'], '22': ['AUGX', 'AUAX', 'AUMX', 'AUXX'],
    '31': ['AAEF'], '33': ['AASP'], '37': ['AEDX'], '38': ['BWBR'], '40': ['AWJX'], '42': ['AAEA', 'AAEE', 'AAEF', 'AAEW'],
    '46': ['AAIX'], '49': ['BWGC', 'BWGS', 'BWGI'], '51': ['AAGX'], '53': ['AVBX'], '54': ['BMCP'], '57': ['AAIM'],
    '58': ['AAEY'], '60': ['AVIX'], '62': ['AADE'], '70': ['AUXX'], '79': ['BWGC', 'BWGS', 'BWGI'], '82': ['AAEE'], '89': ['BWIC']
  };
  const abilityProducts = { AADE: ['AAIM'], AUGX: ['AABA'], AVIX: ['ACSO'] };
  const unitSpells = { ADOX: ['82'], AVGX: ['62'] };

  const mineRates = [30, 60, 120];
  const incomeRanks = { PIB0: 1, PIB1: 2, PIB2: 4, PIB3: 6 };
  function mineIncome(counts, workers, bonusPerMine) {
    const mines = counts.reduce((total, count) => total + count, 0);
    const base = counts.reduce((total, count, level) => total + count * mineRates[level], 0);
    return base + Math.min(workers, mines * 8) * 12 + mines * bonusPerMine;
  }

  const ignoresArmor = code => titans.has(code);
  window.WBC2_BATTLE = { statuses, conditions, garrisonTypes, garrisonBonus, targetEligibility, matchupBonus,
    specialAttack, specialEffects, ignoresArmor, missileResistance, spellProducts, abilityProducts, unitSpells, incomeRanks, mineIncome };
})();
