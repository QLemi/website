(() => {
  const { entries, times, damageMultiplier } = window.WBC2_DATA;
  const { research } = window.WBC2_COMPARISON;

  const fields = {
    fight: 'Walka',
    damage: 'Obrażenia',
    speed: 'Szybkość',
    sight: 'Zasięg widzenia (wartość gry)',
    range: 'Zasięg pocisku',
    resist: 'Premia do odporności na efekty',
    magic: 'Premia do magii',
    mana: 'Pula many',
    manaRate: 'Tempo regeneracji many',
    healing: 'Tempo regeneracji zdrowia',
    training: 'Tempo szkolenia',
    building: 'Tempo budowania',
    conversion: 'Tempo przejmowania',
    experience: 'Premia PD nowej jednostki',
    summonExperience: 'Premia PD przywołanej jednostki',
    assassination: 'Szansa natychmiastowego zabójstwa'
  };
  const percentageFields = new Set([
    fields.manaRate, fields.healing, fields.training, fields.building, fields.conversion, fields.assassination
  ]);
  const rates = new Set([...percentageFields].filter(field => field !== fields.assassination));
  const byId = {};

  function series(family, field, values) {
    for (const [id, value] of Object.entries(values)) {
      (byId[id] ??= []).push({ family, field: fields[field] ?? field, value });
    }
  }

  series('guard', 'fight', { PPGU: 4, PRGU: 9 });
  series('weapons', 'damage', { PWE0: 5, PWE1: 10, PMIT: 15, PANT: 15 });
  series('armor', 'armor', { PAR0: 1, PAR1: 2, PMIT: 3, PANT: 2 });
  series('bows', 'damage', { PFLE: 5, PBOM: 10 });
  series('bows', 'range', { PBOW: 2, PBOM: 4 });
  series('charge', 'fight', { PWAR: 2 });
  series('knighthood', 'fight', { PKNI: 2 });
  series('knighthood', 'speed', { PKNI: 2 });
  series('magic', 'magic', { PLI0: 15, PLI1: 30 });
  series('runners', 'speed', { PMSG: 3, PMSR: 6 });
  series('engineering', 'building', { PENG: 25 });
  series('siege', 'range', { PSIE: 4 });
  series('grave', 'fight', { PTOM: 3 });
  series('haunting', 'speed', { PHAU: 3 });
  series('wailing', 'fight', { PWAI: 3 });
  series('manaRate', 'manaRate', { PMR0: 50, PMR1: 100, PMR2: 200 });
  series('lich', 'range', { PSTA: 2 });
  series('lich', 'fight', { PLKG: 2 });
  series('hunting', 'range', { PHUN: 2 });
  series('tracking', 'speed', { PTRK: 3 });
  series('spear', 'damage', { PSPE: 10 });
  series('raider', 'damage', { PBAR: 10 });
  series('training', 'experience', {
    PTRN: 10, PLO0: 5, PLO1: 10, PLO2: 20, PLO3: 30, PLO4: 40,
    PLO5: 50, PLO6: 60, PLO7: 80, PLO8: 100
  });
  series('gladiators', 'fight', { PGLA: 2 });
  series('vision', 'sight', { PRA0: 2, PRA1: 3, PRA2: 4, PDS0: 2, PDS1: 4 });
  series('horse', 'speed', { PHOM: 3, PHOR: 5 });
  series('horse', 'fight', { PREA: 3, PTRM: 5 });
  series('tattoo', 'armor', { PMAG: 1 });
  series('production', 'training', { PJIH: 25, PSPP: 25, PSU0: 25 });
  series('sartek', 'fight', { PHAN: 3 });
  series('sartek', 'speed', { PWIN: 3 });
  series('horns', 'damage', { PIR0: 5, PIR1: 10 });
  series('sartek', 'armor', { PSH0: 1, PSH1: 2 });
  series('shaman', 'damage', { PSHA: 10 });
  series('harpies', 'fight', { PHAG: 3 });
  series('ogres', 'damage', { PTHU: 10 });
  series('wolves', 'speed', { PWF0: 2, PWF1: 4, PWF2: 6 });
  series('regeneration', 'healing', { PRG0: 50, PRG1: 100, PRG2: 200 });
  series('dragonKnights', 'fight', { PDK0: 2, PDK1: 4, PDK2: 6 });
  series('iceGuard', 'damage', { PDWA: 10 });
  series('conversion', 'conversion', { PHOC: 25, PBRO: 25 });
  series('unicorn', 'damage', { PUNI: 10 });
  series('treant', 'damage', { PTHO: 10 });
  series('treant', 'armor', { PIRB: 2 });
  series('treant', 'fight', { PMIG: 3 });
  series('veil', 'resist', { PRE0: 3, PRE1: 6, PRE2: 9 });
  series('poison', 'assassination', { PBLP: 3 });
  series('order', 'assassination', { PDAO: 3 });
  series('warlock', 'mana', { PSO0: 15, PSO1: 30 });
  series('warlock', 'damage', { PDAR: 15 });
  series('faerieBlade', 'damage', { PFBL: 5 });
  series('faerieSight', 'range', { PFSI: 2 });
  series('faerie', 'armor', { PPA0: 1, PPA1: 2 });
  series('faerie', 'fight', { PFKN: 2 });
  series('faerie', 'speed', { PZE0: 1, PZE1: 2, PZE2: 3 });
  series('faerieFire', 'damage', { PFFI: 5 });
  series('goldWyvern', 'speed', { PWYV: 3 });
  series('forge', 'speed', { PFOR: 2 });
  series('alchemicalFire', 'damage', { PAF0: 10, PAF1: 20 });
  series('golems', 'damage', { PSHT: 10 });
  series('golems', 'fight', { PIRO: 3 });
  series('forgottenPower', 'speed', { PFP0: 2, PFP1: 3, PFP2: 4 });
  series('forgottenPower', 'fight', { PFP0: 2, PFP1: 3, PFP2: 4 });
  series('ctharos', 'damage', { PCTH: 5 });
  series('inferno', 'fight', { PIFU: 3 });
  series('nightmares', 'speed', { PDWI: 3 });
  series('demons', 'armor', { PIN0: 1, PIN1: 2 });
  series('gate', 'summonExperience', { PGA0: 20, PGA1: 40 });

  const conditional = new Set([
    'PDRU', 'PFAN', 'PGA0', 'PGA1', 'PDK0', 'PDK1', 'PDK2', 'PHUN', 'PFFI', 'PSHA', 'PENG'
  ]);

  function dependencies(race, id) {
    const required = new Set();
    function visit(code) {
      for (const dependency of race.tech[code]?.requires ?? []) {
        if (required.has(dependency)) continue;
        required.add(dependency);
        visit(dependency);
      }
    }
    visit(id);
    return required;
  }

  function toggle(race, code, selected, id, checked) {
    const available = new Set(research(race, code).map(item => item.id));
    if (!available.has(id)) return;
    if (checked) {
      selected.add(id);
      for (const prerequisite of dependencies(race, id)) {
        if (available.has(prerequisite)) selected.add(prerequisite);
      }
    } else {
      selected.delete(id);
      for (const active of selected) {
        if (dependencies(race, active).has(id)) selected.delete(active);
      }
    }
  }

  const noPain = 'Znieczulenie działa tylko na jednostkę Ork. Po uwzględnieniu pancerza gra dzieli dodatnie obrażenia od objętych efektem pocisków przez 8, zaokrągla w dół i stosuje minimum 1 lub 2 zależnie od pocisku. Wartość pancerza kłutego pozostaje taka sama.';
  const explanations = { PNOP: noPain };

  function preview(race, code, selected, stats = entries[code].stats) {
    const entry = entries[code];
    const base = { ...stats };
    if (times[race.id]?.[code] !== undefined) base['Czas szkolenia (s)'] = times[race.id][code];
    if (base['Mana (pula / regeneracja w konfiguracji)']) {
      [base[fields.mana], base['Regeneracja many (wartość gry)']] =
        base['Mana (pula / regeneracja w konfiguracji)'].split('/').map(Number);
    }
    const values = { ...base };
    const notes = [];
    const families = new Map();
    for (const upgrade of selected?.size ? research(race, code) : []) {
      if (!selected.has(upgrade.id)) continue;
      const effects = byId[upgrade.id] ?? [];
      for (const { family, field, value } of effects) {
        if (upgrade.id === 'PMIT' && field === fields.damage && base['Pocisk (kod gry)']) continue;
        const id = family + '/' + field;
        const previous = families.get(id);
        if (!previous || previous.value < value) families.set(id, { field, value });
      }
      if (!effects.length || conditional.has(upgrade.id)) {
        notes.push({ name: race.groups.research[upgrade.id].name,
          description: explanations[upgrade.id] ?? entries[upgrade.id]?.help?.[0] });
      }
    }
    let armorBonus = 0;
    for (const { field, value } of families.values()) {
      if (field === 'armor') {
        armorBonus += value;
        continue;
      }
      if (base[field] == null && [fields.range, fields.assassination, fields.mana].includes(field)) continue;
      base[field] ??= rates.has(field) ? 100 : 0;
      values[field] ??= base[field];
      values[field] += value;
    }
    const armor = entry.armor?.map(value => value + armorBonus);
    return { base, values, armor, notes };
  }

  function armorMultiplier(value) {
    return Number.isInteger(value) ? damageMultiplier[Math.min(value, damageMultiplier.length - 1)] : undefined;
  }

  window.WBC2_UNIT_UPGRADES = { toggle, preview, percentageFields, armorMultiplier, explanations };
})();
