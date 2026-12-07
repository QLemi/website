(() => {  const growth = {
    'Walka': [
      [0, 4, 2, 2, 2, 2, 2, 2, 3],
      [5, 8, 2, 2, 2, 2, 2, 2, 3],
      [9, 12, 1, 1, 1, 1, 2, 2, 2],
      [13, 16, 1, 1, 1, 1, 1, 2, 2],
      [17, 20, 0, 1, 1, 0, 1, 1, 2],
      [21, 24, 0, 1, 1, 0, 1, 1, 1],
      [25, 28, 0, 0, 1, 0, 0, 1, 1],
      [29, 99, 0, 0, 0, 0, 0, 0, 1]
    ],
    'Szybkość': [
      [0, 4, 1, 1, 1, 2, 2, 2, 3],
      [5, 8, 1, 1, 1, 1, 2, 2, 3],
      [9, 12, 0, 1, 0, 1, 1, 2, 2],
      [13, 16, 0, 1, 0, 1, 1, 1, 2],
      [17, 20, 0, 0, 1, 0, 0, 1, 2],
      [21, 24, 0, 0, 0, 0, 0, 0, 2],
      [25, 28, 0, 0, 0, 0, 0, 0, 2],
      [29, 99, 0, 0, 0, 0, 0, 0, 2]
    ],
    'Punkty zdrowia': [
      [0, 30, 2, 2, 2, 4, 5, 6, 20],
      [31, 50, 5, 5, 5, 10, 10, 10, 25],
      [51, 70, 10, 10, 20, 20, 30, 40, 50],
      [71, 90, 10, 10, 20, 20, 30, 30, 50],
      [91, 120, 10, 10, 10, 10, 20, 20, 50],
      [121, 160, 10, 10, 10, 10, 10, 10, 50],
      [161, 220, 10, 10, 10, 10, 10, 10, 50],
      [221, 999, 10, 10, 10, 10, 10, 10, 50]
    ],
  };

  function apply(model, medals) {
    if (!medals) return model;
    const values = { ...model.values };
    for (const [field, bands] of Object.entries(growth)) {
      const initial = model.base[field];
      if (!Number.isFinite(initial)) continue;
      let value = initial;
      for (let medal = 1; medal <= medals; medal++) {
        const band = bands.find(([low, high]) => value >= low && value <= high);
        value += band?.[medal + 1] ?? 0;
        if (field !== 'Punkty zdrowia') value = Math.min(value, 30);
      }
      values[field] += value - initial;
    }
    if (Number.isFinite(values.Obrażenia)) {
      values.Obrażenia += medals + Math.max(0, medals - 3) + (medals >= 7 ? 2 : 0);
    }
    return { ...model, values };
  }

  window.WBC2_UNIT_LEVEL_STATS = { apply };
})();
