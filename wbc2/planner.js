(() => {
  const ZERO = [0, 0, 0, 0];

  function entriesFor(race) {
    return Object.assign({}, ...Object.values(race.groups));
  }

  function sumCosts(rows) {
    return rows.reduce((total, row) => total.map((value, index) =>
      value === null || row.cost[index] === null ? null : value + row.cost[index] * row.qty
    ), ZERO.slice());
  }

  function plan(race, target, quantity, startingHq, chosenOption) {
    const entries = entriesFor(race);
    const alreadyBuilt = startingHq ? [race.hq + '0'] : [];
    const initial = { paid: new Set(alreadyBuilt), rows: [], notes: new Set() };
    const rank = state => {
      const highestHq = Math.max(0, ...[...state.paid].filter(code => code.startsWith(race.hq))
        .map(code => Number(code.at(-1))));
      const cost = sumCosts(state.rows).reduce((sum, value) => sum + (value ?? 100000), 0);
      return [state.notes.size, highestHq, cost];
    };

    function take(code, qty, state, visiting, forced) {
      if (state.paid.has(code)) return state;
      const entry = entries[code];
      if (!entry || visiting.has(code) || !race.tech[code]?.options.length) {
        throw new Error('Nie można wyliczyć ścieżki dla: ' + (entry?.name ?? code) + '.');
      }
      const node = race.tech[code];
      const nextVisiting = new Set([...visiting, code]);
      const results = [];
      let error;
      for (const option of forced ? [forced] : node.options) {
        try {
          let next = { paid: new Set(state.paid), rows: state.rows.slice(), notes: new Set(state.notes) };
          if (option.method === 'capture') {
            next.notes.add('Przejmij na mapie: ' + (entries[option.parent]?.name ?? option.parent) + '. Koszt przejęcia zależy od sytuacji.');
          } else if (option.parent) {
            const inputCount = option.method === 'morph' ? qty * option.count : 1;
            next = take(option.parent, inputCount, next, nextVisiting);
          }
          if (/^[1-4]$/.test(option.gate ?? '')) {
            const gate = race.hq + option.gate;
            if (gate !== code) next = take(gate, 1, next, nextVisiting);
          }
          if (option.gate === 'H') next.notes.add('Akcja zależna od bohatera. Sprawdź wymagania w profilu.');
          if (option.gate === 'L') next.notes.add('Tytan. Ścieżka uwzględnia koszty zasobów, bez ograniczeń danego trybu gry.');
          for (const need of node.requires) next = take(need, 1, next, nextVisiting);
          if (!race.groups.units[code]) next.paid.add(code);
          next.rows.push({ id: code, label: entry.name, qty, cost: entry.cost, method: option.method });
          results.push(next);
        } catch (problem) {
          error = problem;
        }
      }
      if (!results.length) throw error;
      return results.sort((left, right) => {
        const a = rank(left);
        const b = rank(right);
        return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
      })[0];
    }

    return take(target, quantity, initial, new Set(), chosenOption);
  }

  window.WBC2_PLANNER = { entriesFor, sumCosts, plan };
})();
