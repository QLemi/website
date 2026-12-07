(() => {
  const { races } = window.WBC2_DATA;
  const neutral = races.find(race => race.id === 'mapa');
  for (const race of races.filter(item => item.hq)) {
    for (const [code, unit] of Object.entries(race.groups.units)) {
      const options = race.tech[code]?.options ?? [];
      if (options.some(option => option.method !== 'capture') || unit.kind === 'Odblokowanie kampanii') continue;
      if (options.some(option => option.method === 'capture') || code === 'ACSO') {
        neutral.groups.units[code] ??= unit;
      }
      delete race.groups.units[code];
      delete race.tech[code];
    }
  }
})();
