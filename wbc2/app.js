(() => {
  const data = window.WBC2_DATA;
  const raceUI = window.WBC2_RACE_UI;
  const comparisonData = window.WBC2_COMPARISON;
  const battle = window.WBC2_BATTLE;
  const upgradesModel = window.WBC2_UNIT_UPGRADES;
  const levelStats = window.WBC2_UNIT_LEVEL_STATS;
  const heroCatalog = window.WBC2_HERO_CATALOG;
  const selectedLevels = new Map();
  const upgradeSelections = new Map();
  const $ = id => document.getElementById(id);
  if (!data || !raceUI || !comparisonData || !battle || !upgradesModel || !levelStats || !heroCatalog) {
    $('load-status').textContent = 'Nie udało się wczytać danych katalogu.';
    return;
  }

  const resources = ['Złoto', 'Metal', 'Kamień', 'Kryształ'];
  const groupNames = { units: 'Jednostki', buildings: 'Budynki', research: 'Badania i ulepszenia', heroes: 'Bohaterowie', other: 'Archiwum' };
  const views = { overview: 'Przegląd', base: 'Panel bazy', ...groupNames, economy: 'Ekonomia' };
  const referenceNames = {
    mechanics: 'Mechaniki gry', compare: 'Porównywarka jednostek', combat: 'Walka i pancerz', statuses: 'Statusy i odporności',
    preset: 'Konfigurator bohatera', classes: 'Profesje i specjalności', 'hero-tools': 'Kalkulatory bohatera',
    Hero: 'Cechy i umiejętności', Spells: 'Księga zaklęć',
    Treasure: 'Zestawy skarbów', Campaign: 'Kampania Etherii', Quests: 'Zadania',
    Editor: 'Edytor scenariuszy', Appendix: 'Podręcznik reguł'
  };
  const referenceSections = {
    war: { name: 'Walka i armia', art: 'war', summary: 'Obrażenia, pancerz, szanse trafienia i porównania jednostek.', topics: {
      combat: 'Sprawdź obrażenia po uwzględnieniu pancerza i szanse różnych trafień.',
      statuses: 'Sprawdź czas działania efektów oraz jednostki, które je nakładają.',
      compare: 'Porównaj jednostki i budowniczych między rasami.'
    } },
    character: { name: 'Bohater i magia', art: 'archmage', summary: 'Ścieżki rozwoju bohatera, szkoły magii i wyposażenie.', topics: {
      preset: 'Wybierz rasę, profesję i specjalność. Sprawdź dostępne zdolności oraz czary.',
      classes: 'Sprawdź, jakie specjalności, zdolności rasowe i szkoły magii są dostępne dla bohatera.',
      Spells: 'Przejrzyj wszystkie czary, ich koszt many, efekty i warianty mistrzostwa.',
      'hero-tools': 'Sprawdź poziom z PD oraz efekty treningu, magii, dowodzenia i innych umiejętności.',
      Hero: 'Przeszukuj cechy, umiejętności i specjalizacje bohaterów.',
      Treasure: 'Sprawdź skład i premie zestawów skarbów.'
    } },
    scenarios: { name: 'Kampania i scenariusze', art: 'campaign', summary: 'Prowincje Etherii, zadania i tworzenie własnych map.', topics: {
      Campaign: 'Przeglądaj prowincje Etherii.',
      Quests: 'Sprawdź zadania Kaplicy i Mauzoleum.',
      Editor: 'Znajdź instrukcje dotyczące tworzenia map i wydarzeń.'
    } },
    rules: { name: 'Reguły i tabele', art: 'rules', summary: 'Tabele gry, skróty klawiszowe i przydatne reguły.', topics: {
      Appendix: 'Przejrzyj tabele według tematu, wyszukaj skrót i sprawdź wpływ pancerza lub pogody.'
    } }
  };
  const topicArt = {
    compare: 'art:AHIX', combat: 'art:AHDX', statuses: 'art:AAAR', preset: 'archmage', classes: 'fighter', 'hero-tools': 'stats', Hero: 'skills',
    Spells: 'spellbook', Treasure: 'treasure', Campaign: 'campaign', Quests: 'quests', Editor: 'editor', Appendix: 'rules'
  };
  const referenceSectionOf = group => Object.keys(referenceSections).find(id => Object.hasOwn(referenceSections[id].topics, group));
  const mapRace = data.races.find(race => race.id === 'mapa');
  const heroRecords = Object.entries(mapRace.groups.other).filter(([, row]) => /\bHero$/i.test(row.english));
  if (heroRecords.length) {
    mapRace.groups.heroes = Object.fromEntries(heroRecords.map(([code, row]) =>
      [code, { ...row, name: code === 'ABHX' ? 'Minotaur Hero' : row.name,
        english: code === 'ABHX' ? 'Minotaur Hero' : row.english, kind: 'Rekord bohatera' }]));
    mapRace.groups.other = Object.fromEntries(Object.entries(mapRace.groups.other)
      .filter(([code]) => !Object.hasOwn(mapRace.groups.heroes, code)));
  }
  const templeUnits = {
    BTCE: ['AAAR'], BTDR: ['AADR'], BTEL: ['AAEA', 'AAEF', 'AAEE', 'AAEW'], BTIN: ['AADE']
  };
  for (const code of Object.keys(templeUnits)) {
    mapRace.groups.buildings[code] = { ...mapRace.groups.buildings[code], kind: 'Świątynia' };
  }
  const methodNames = { production: 'Produkcja / rozbudowa', build: 'Budowa', capture: 'Produkcja po przejęciu', morph: 'Przekształcenie' };
  const stageNames = ['Early game', 'Mid game', 'Late game'];
  const economyCategories = { budynki: 'Budynki', badania: 'Ulepszenia', armia: 'Armia' };
  const economyPlans = new Map();
  let percent, number, plural, collation;
  function setFormats() {
    const locale = window.WBC2_LANGUAGE.code;
    percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
    number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    plural = new Intl.PluralRules(locale);
    collation = new Intl.Collator(locale, { numeric: true });
  }
  setFormats();
  const settings = { search: '', kind: '', sort: 'order' };
  const catalogSearch = { query: '', group: '' };
  const searchableGroups = ['units', 'buildings', 'research', 'heroes', 'other'];
  const searchGroups = { ...groupNames, spells: 'Zaklęcia', classes: 'Specjalności bohaterów', rules: 'Reguły', tools: 'Działy i narzędzia', Hero: 'Cechy, umiejętności i zdolności',
    Treasure: 'Zestawy skarbów', Campaign: 'Prowincje', Quests: 'Zadania', Editor: 'Edytor scenariuszy' };
  let searchIndex;
  const view = $('view');
  let current;
  const catalogDisplay = new Map();
  const catalogViewKey = () => current.race.id + '/' + current.tab;
  const cardDisplay = () => catalogDisplay.get(catalogViewKey()) ?? 'graphics';
  let researchSource = '';
  const resourceIcons = ['gold', 'metal', 'stone', 'crystal'];
  const unitMetrics = [
    { field: 'Punkty zdrowia', title: 'PZ' },
    { field: 'Walka', title: 'Walka' },
    { field: 'Obrażenia', title: 'Obrażenia' },
    { field: 'Szybkość', title: 'Szybkość' },
    { field: 'Czas szkolenia (s)', title: 'Czas (s)', lower: true }
  ];
  const buildMetric = { field: 'Budowanie', title: 'Budowanie' };
  const towerMetrics = [
    { field: 'Punkty zdrowia', title: 'PZ' },
    { field: 'Obrażenia', title: 'Obrażenia' },
    { field: 'Zasięg pocisku', title: 'Zasięg pocisku' },
    { field: 'Czas budowy (wartość bazowa)', title: 'Czas budowy (s)', lower: true },
    { field: 'Premia limitu armii (konfiguracja)', title: 'Premia limitu armii' }
  ];
  const comparison = { race: '', tier: '', metric: '', order: 'best', query: '' };
  const indexFilters = { query: '', category: '' };
  const classFilters = { race: '', profession: '' };
  const spellFilters = { query: '', level: '', skill: 10, magery: 13 };
  let bookQuery = '';

  const escape = value => String(value ?? '—').replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const fmt = value => value == null ? '—' : number.format(value);
  const isEnglish = () => window.WBC2_LANGUAGE.code === 'en';
  const displayName = value => isEnglish() ? window.WBC2_LANGUAGE.english(value) : value;
  const damageTypeName = value => value === 'Magia' && isEnglish() ? 'Magic' : value;
  const compareNames = (left, right) => collation.compare(displayName(left), displayName(right));
  const itemCount = (value, total) => fmt(value) + (isEnglish() ? ' of ' : ' z ') + fmt(total);
  const selectedUpgrades = (value, total) => itemCount(value, total) + (isEnglish() ? ' selected' : ' zaznaczonych');
  const normalized = value => String(value).toLocaleLowerCase('pl').replace(/ł/g, 'l').normalize('NFD').replace(/\p{Diacritic}/gu, '');
  const searchable = values => normalized(values.filter(Boolean).flatMap(value =>
    [value, window.WBC2_LANGUAGE.english(String(value))]).join(' '));
  const raceHref = (race, tab = 'overview', code = '') => '#' + [race.id, tab, code].filter(Boolean).join('/');
  const refHref = (group = '', id = '') => '#' + ['mechaniki', group, id].filter(Boolean).join('/');
  const keys = group => Object.keys(group ?? {});
  const selected = (value, expected) => String(value) === String(expected) ? ' selected' : '';
  const active = yes => yes ? ' aria-current="page"' : '';
  const entryCode = (race, code) => ['units', 'buildings', 'research', 'heroes']
    .find(group => Object.hasOwn(race.groups[group] ?? {}, code)) ?? 'other';
  const label = (race, code) => race.groups[entryCode(race, code)]?.[code]?.name ?? data.entries[code]?.name ?? code;

  function linkEntry(race, code) {
    const group = entryCode(race, code);
    const name = escape(label(race, code));
    return race.groups[group]?.[code] ? '<a href="' + raceHref(race, group, code) + '">' + name + '</a>' : name;
  }

  function linkedCatalogEntry(code, preferred = mapRace) {
    const race = [preferred, mapRace, ...data.races].find(item => entryCode(item, code) !== 'other');
    return race ? linkEntry(race, code) : '';
  }

  function relatedSpells(ids) {
    return ids.map(id => {
      const spell = allSpells.find(item => item.id === id);
      return spell ? '<a href="' + refHref('Spells', id) + '">' + escape(spell.name) + '</a>' : '';
    }).filter(Boolean);
  }

  function summonLinks(race, code) {
    const spellIds = keys(battle.spellProducts).filter(id => battle.spellProducts[id].includes(code));
    const createdBy = keys(battle.abilityProducts).filter(id => battle.abilityProducts[id].includes(code));
    const products = battle.abilityProducts[code] ?? [];
    return [
      ['Zaklęcia tworzące ten obiekt lub jednostkę', relatedSpells(spellIds)],
      ['Tworzą tę jednostkę', createdBy.map(id => linkedCatalogEntry(id, race))],
      ['Tworzone jednostki', products.map(id => linkedCatalogEntry(id, race))],
      ['Zaklęcia przywołujące dostępne tej jednostce', relatedSpells(battle.unitSpells[code] ?? [])]
    ].filter(([, links]) => links.some(Boolean)).map(([title, links]) => '<p><strong>' + title + '</strong> · ' +
      links.filter(Boolean).join(', ') + '</p>').join('');
  }

  function table(head, body, title, className = '') {
    return '<div class="table-wrap" role="region" aria-label="' + escape(title) + '" tabindex="0"><table class="' + className +
      '"><thead><tr>' + head.map(text => '<th scope="col">' + escape(text) + '</th>').join('') +
      '</tr></thead><tbody>' + body + '</tbody></table></div>';
  }

  function costCells(cost, showZero = true) {
    return cost.map((value, i) => '<td class="numeric resource-' + i + (value === 0 ? ' zero' : '') + '">' + (showZero || value !== 0 ? fmt(value) : '—') + '</td>').join('');
  }

  function costCards(cost) {
    return '<dl class="cost-grid">' + cost.map((value, i) =>
      '<div class="resource-' + i + '"><dt>' + (current.race?.hq ? raceUI.icon(resourceIcons[i]) + ' ' : '') + resources[i] + '</dt><dd>' + fmt(value) + '</dd></div>').join('') + '</dl>';
  }

  function addCost(total, cost, quantity = 1) {
    if (!quantity) return;
    cost.forEach((value, i) => {
      total[i] = Number.isFinite(total[i]) && Number.isFinite(value) ? total[i] + value * quantity : null;
    });
  }

  function pairs(fields) {
    return '<dl class="pairs">' + Object.entries(fields).map(([field, value]) =>
      '<div><dt>' + escape(field) + '</dt><dd>' + escape(field === 'Typ obrażeń' ? damageTypeName(value) : value) + '</dd></div>').join('') + '</dl>';
  }

  function panel(title, body, subtitle = '') {
    return '<section class="panel"><div class="section-head"><h3>' + escape(title) + '</h3>' +
      (subtitle ? '<p>' + escape(subtitle) + '</p>' : '') + '</div>' + body + '</section>';
  }

  function routeFromUrl() {
    const [raceId, tab, code, profession, speciality] = location.hash.slice(1).split('/');
    if (raceId === 'szukaj') return { group: 'search' };
    if (raceId === 'mechaniki') {
      if (tab === 'combat') return { group: tab, attackerRace: code, attackerCode: profession };
      if (tab === 'preset') return { group: tab, code, profession, speciality };
      return { group: Object.hasOwn(referenceNames, tab) || Object.hasOwn(referenceSections, tab) ? tab : 'mechanics', code };
    }
    if (raceId === 'sources') return { group: 'rules' };
    const race = data.races.find(row => row.id === raceId) ?? data.races[0];
    const record = /^[A-Z0-9]{4}$/.test(code ?? '') ? code : '';
    const section = race === mapRace && tab === 'other' && race.groups.heroes?.[record] ? 'heroes' : tab;
    const valid = Object.hasOwn(race.groups, section) || (race.hq && ['base', 'economy'].includes(section));
    return { race, tab: valid ? section : 'overview', code: record };
  }

  function navigation() {
    const race = current.race;
    $('races').innerHTML = data.races.map(item =>
      '<a href="' + raceHref(item) + '"' + active(item === race) + '>' + mechanicsVisual(item.hq ? 'race-' + item.id.toLowerCase() : 'campaign', 'race-nav-art') + escape(item.name) + '</a>').join('');
    const group = current.group;
    const section = Object.hasOwn(referenceSections, group) ? group : referenceSectionOf(group);
    $('references').innerHTML = '<h2><a href="' + refHref() + '"' + active(group === 'mechanics') +
      '>Mechaniki gry</a></h2>' + Object.entries(referenceSections).map(([id, item]) =>
      '<a class="mechanics-side-link" href="' + refHref(id) + '"' + active(section === id) + '>' +
      mechanicsVisual(item.art, 'mechanics-side-art') + '<span>' + escape(item.name) + '</span></a>').join('');
    const mobileValue = race?.id ?? (section ? 'mechaniki/' + group : group === 'mechanics' ? 'mechaniki' : '');
    $('mobile-race').innerHTML = '<option value="" disabled' + selected('', mobileValue) + '>Wybierz dział</option>' +
      data.races.map(item => '<option value="' + item.id + '"' + selected(item.id, mobileValue) + '>' + escape(item.name) + '</option>').join('') +
      '<option value="mechaniki"' + selected('mechaniki', mobileValue) + '>Mechaniki gry</option>' +
      Object.entries(referenceSections).map(([id, item]) => '<optgroup label="' + escape(item.name) + '">' +
        '<option value="mechaniki/' + id + '"' + selected('mechaniki/' + id, mobileValue) + '>Przegląd</option>' +
        keys(item.topics).map(topic => '<option value="mechaniki/' + topic + '"' + selected('mechaniki/' + topic, mobileValue) +
          '>' + escape(referenceNames[topic]) + '</option>').join('') + '</optgroup>').join('');
    const tabs = $('tabs');
    tabs.setAttribute('aria-label', race ? 'Widok katalogu' : 'Tematy mechanik gry');
    tabs.classList.toggle('mechanics-tabs', Boolean(section));
    tabs.innerHTML = race ? Object.entries(views).filter(([id]) =>
      id === 'overview' || race.groups[id] || (race.hq && ['base', 'economy'].includes(id))).map(([id, name]) =>
      '<a href="' + raceHref(race, id) + '"' + active(current.tab === id) + '>' +
      raceUI.icon(({ base: 'buildings', heroes: 'shield', other: 'research' })[id] ?? id) + catalogTitle(race, id, name) + '</a>').join('') :
      section ? '<a href="' + refHref(section) + '"' + active(group === section) + '>' +
      mechanicsVisual(referenceSections[section].art, 'mechanics-tab-art') + 'Przegląd</a>' +
      keys(referenceSections[section].topics).map(topic => '<a href="' + refHref(topic) + '"' + active(group === topic) +
        '>' + mechanicsVisual(topicArt[topic], 'mechanics-tab-art') + referenceNames[topic] + '</a>').join('') : '';
    const path = $('mechanics-path');
    path.hidden = !section && !(race && current.tab !== 'overview');
    path.innerHTML = section ? '<a href="' + refHref() + '">Mechaniki gry</a>' +
      (section !== group ? '<span aria-hidden="true">›</span><a href="' + refHref(section) + '">' +
        escape(referenceSections[section].name) + '</a>' : '') : race && current.tab !== 'overview' ?
      '<a href="' + raceHref(race) + '">' + escape(race.name) + '</a><span aria-hidden="true">›</span><a href="' +
      raceHref(race, current.tab) + '">' + escape(catalogTitle(race, current.tab, views[current.tab])) + '</a>' : '';
    const pageArt = $('mechanics-page-art');
    const cover = race ? (race.hq ? 'race-' + race.id.toLowerCase() : 'campaign') : group === 'mechanics' ? 'rules' : referenceSections[group]?.art ?? topicArt[group];
    pageArt.hidden = !cover;
    pageArt.innerHTML = cover ? mechanicsVisual(cover, 'mechanics-heading-art', true) : '';
    const searchLink = $('catalog-search-link');
    if (current.group === 'search') searchLink.setAttribute('aria-current', 'page');
    else searchLink.removeAttribute('aria-current');
    const raceTitle = race && (current.tab === 'overview' ? race.name : catalogTitle(race, current.tab, views[current.tab]));
    $('page-title').textContent = raceTitle ?? referenceNames[group] ?? referenceSections[group]?.name ??
      (current.group === 'search' ? 'Szukaj w encyklopedii' : 'Mechaniki gry');
    const tabHelp = {
      base: 'Wybierz budynek, aby sprawdzić wymagania i dostępne polecenia.',
      units: 'Porównaj karty. W profilu sprawdzisz statystyki, pancerz i warunki dostępu.',
      buildings: race === mapRace ? 'Otwórz obiekt, aby sprawdzić jego funkcję w scenariuszu.' : 'Sprawdź koszt budowy, wymagania i dostępną produkcję.',
      research: 'Wybierz badanie, aby sprawdzić jego koszt, miejsce opracowania i powiązane jednostki.',
      heroes: 'Szablony bohaterów używanych w scenariuszach i zasady zdobywania poziomów.',
      other: 'Dodatkowe jednostki i obiekty dostępne w scenariuszach.',
      economy: 'Zestaw wydatki na armię, budynki i badania z posiadanymi zasobami.'
    };
    $('page-subtitle').textContent = race && tabHelp[current.tab] ? race.name + ' · ' + tabHelp[current.tab] : race?.hq ? 'Jednostki, budynki, badania i koszty rozwoju' :
      race ? 'Obiekty mapy, świątynie, jednostki i rekordy bohaterów' :
        group === 'search' ? 'Katalog ras, zaklęcia, specjalności, reguły i narzędzia' : section && group !== section ?
          referenceSections[section].topics[group] : referenceSections[group]?.summary ?? 'Dokumentacja Warlords Battlecry II';
    document.title = (race && current.tab !== 'overview' ? race.name + ' · ' : '') +
      $('page-title').textContent + ' | Warlords Battlecry II';
    document.body.dataset.race = race?.id ?? 'reference';
  }

  function catalogTitle(race, group, title = groupNames[group]) {
    return race === mapRace && group === 'buildings' ? 'Obiekty mapy' : title;
  }

  function iconCosts(cost) {
    return '<div class="race-resources">' + cost.map((value, i) =>
      value > 0 ? '<span class="resource-' + i + '" title="' + resources[i] + '"><span class="visually-hidden">' +
        resources[i] + ' </span>' + raceUI.icon(resourceIcons[i]) + fmt(value) + '</span>' : '').join('') +
      (cost.every(value => !value) ? '<small>' + (cost.includes(null) ? 'Brak ceny w katalogu' : 'Bez kosztu surowców') + '</small>' : '') + '</div>';
  }

  function entryArt(race, code, options = {}) {
    const group = entryCode(race, code);
    const source = race.tech?.[code]?.options.find(item => item.parent)?.parent;
    return raceUI.art(code, { race: race.id, group, source, ...options });
  }

  function entryTile(race, group, code, row) {
    const stats = data.entries[code]?.stats ?? {};
    const strip = (group === 'heroes' ? [] : [['Punkty zdrowia', 'health'], ['Obrażenia', 'weapons'], ['Szybkość', 'speed']])
      .filter(([name]) => stats[name] != null).map(([name, icon]) =>
        '<span title="' + name + '"><span class="visually-hidden">' + name + ' </span>' + raceUI.icon(icon) + fmt(stats[name]) + '</span>').join('');
    return '<a class="race-tile" href="' + raceHref(race, group, code) + '"' + active(current.code === code) +
      '><div class="race-tile-art">' + entryArt(race, code) + '</div><div><strong>' + escape(row.name) + '</strong><small>' +
      escape(row.kind) + '</small>' + (strip ? '<div class="race-stat-strip">' + strip + '</div>' : '') +
      (race.hq || row.cost.some(Number.isFinite) ? iconCosts(row.cost) : '') + '</div></a>';
  }

  function buildingCommands(race, code, group) {
    const products = (race.production[code] ?? []).filter(item => entryCode(race, item.id) === group);
    if (!products.length) return '';
    const section = { units: 'Szkolenie jednostek', research: 'Badania i ulepszenia', buildings: 'Rozbudowa' }[group];
    const tiles = products.map(({ id, gate }) => {
      const row = race.groups[group][id];
      const hint = gate === 'L' ? 'Tytan' : gate === 'H' ? 'Zależne od bohatera' : '';
      return '<a class="race-command" href="' + raceHref(race, group, id) + '"><div class="race-command-art">' +
        entryArt(race, id, { source: code, command: true }) + '</div><div class="race-command-text"><strong>' + escape(row.name) +
        '</strong>' + (hint ? '<small>' + hint + '</small>' : '') + iconCosts(row.cost) + '</div></a>';
    }).join('');
    return '<div><h4>' + section + '</h4><div class="race-command-grid">' + tiles + '</div></div>';
  }

  function baseView(race) {
    const buildings = race.groups.buildings;
    const code = Object.hasOwn(buildings, current.code) ? current.code : race.hq + '0';
    const row = buildings[code];
    const next = ['units', 'research', 'buildings'].map(group => buildingCommands(race, code, group)).join('');
    const requirements = race.tech[code]?.requires ?? [];
    const selectBuilding = '<label>Wybierz budynek<select id="base-building">' + Object.entries(buildings).map(([id, building]) =>
      '<option value="' + id + '"' + selected(id, code) + '>' + escape(building.name) + '</option>').join('') + '</select></label>';
    return '<section class="race-board race-base-layout"><div><h3>' + escape(row.name) + '</h3>' +
      '<div class="race-artboard">' + entryArt(race, code, { large: true, eager: true }) + '</div>' + iconCosts(row.cost) +
      '<div class="record-actions"><a class="button" href="' + raceHref(race, 'buildings', code) + '">Profil budynku</a></div></div>' +
      '<div class="race-base-controls">' + selectBuilding + (requirements.length ? '<div><h4>Wymagania</h4>' +
        requirements.map(id => linkEntry(race, id)).join(' · ') + '</div>' : '') +
      (next ? '<div class="race-command-board">' + next + '</div>' : '<p>Ten budynek nie ma wpisów produkcji ani badań.</p>') + '</div></section>' +
      panel('Budynki', '<div class="race-tile-grid">' + Object.entries(buildings).map(([id, building]) =>
        '<a class="race-command" href="' + raceHref(race, 'base', id) + '"' + active(id === code) +
        '><div class="race-command-art">' + entryArt(race, id) + '</div><div class="race-command-text"><strong>' +
        escape(building.name) + '</strong></div></a>').join('') + '</div>');
  }

  function unitSelection(race, code) {
    const key = race.id + '/' + code;
    if (!upgradeSelections.has(key)) upgradeSelections.set(key, new Set());
    return upgradeSelections.get(key);
  }

  function unitResearch(race, code, enabled) {
    const upgrades = comparisonData.research(race, code);
    if (!upgrades.length) return '';
    const cards = upgrades.map(({ id, label: effect }) => {
      const row = race.groups.research[id];
      const parents = [...new Set((race.tech[id]?.options ?? []).map(option => option.parent).filter(Boolean))];
      return '<article class="unit-upgrade"><div class="unit-upgrade-heading">' + entryArt(race, id) + '<div><small>' +
        escape(effect) + '</small><h4>' + linkEntry(race, id) + '</h4></div>' +
        '<label class="unit-upgrade-check"><input type="checkbox" data-unit-upgrade="' + id + '" aria-label="' +
        escape(row.name) + '" ' + (enabled.has(id) ? 'checked' : '') + '><span>Ukończone</span></label></div>' +
        '<p>' + escape(data.entries[id]?.help?.[0] ?? '') + '</p>' + iconCosts(row.cost) +
        (parents.length ? '<small class="upgrade-origin">Budynek · ' + parents.map(parent => race.groups.buildings[parent] ?
          '<a href="' + raceHref(race, 'base', parent) + '">' + escape(label(race, parent)) + '</a>' : linkEntry(race, parent)).join(', ') +
          '</small>' : '') + '</article>';
    }).join('');
    return panel('Ulepszenia jednostki', '<div class="unit-upgrade-toolbar"><span id="unit-upgrade-count">' +
      selectedUpgrades(enabled.size, upgrades.length) + '</span><button type="button" class="button" id="reset-unit-upgrades"' +
      (enabled.size ? '' : ' disabled') + '>Wyczyść</button></div><div id="unit-upgrade-budget" class="unit-upgrade-budget" aria-live="polite">' +
      unitUpgradeBudget(race, enabled) + '</div><div class="unit-upgrades">' + cards + '</div>' +
      '<p class="note unit-upgrade-method">W koszt wchodzą zaznaczone badania, w tym automatycznie zaznaczone wcześniejsze poziomy. ' +
      'Premia serii odpowiada najwyższemu ukończonemu poziomowi.</p>',
      'Zaznacz ukończone badania, aby porównać statystyki.');
  }

  function morphCost(race, code, option, seen = new Set()) {
    const unit = race.groups.units[code];
    if (!unit || seen.has(code) || !unit.cost.every(Number.isFinite)) return null;
    if (!option) return unit.cost;
    const parentOptions = race.tech[option.parent]?.options ?? [];
    const parentMorphs = parentOptions.filter(route => route.method === 'morph');
    if (parentMorphs.length && parentOptions.length > 1) return null;
    const inputCost = morphCost(race, option.parent, parentMorphs[0], new Set([...seen, code]));
    if (!inputCost) return null;
    const total = unit.cost.slice();
    addCost(total, inputCost, option.count);
    return total;
  }

  function unitMorphs(race, code) {
    const rows = Object.entries(race.groups.units).flatMap(([target, unit]) =>
      (race.tech[target]?.options ?? []).filter(option => option.method === 'morph' &&
        (target === code || option.parent === code) && race.groups.units[option.parent]).map(option => {
        const from = (option.count > 1 ? fmt(option.count) + ' × ' : '') +
          (code === option.parent ? escape(label(race, code)) : linkEntry(race, option.parent));
        const to = code === target ? escape(unit.name) : linkEntry(race, target);
        const total = morphCost(race, target, option);
        const requirements = race.tech[target].requires.map(id => linkEntry(race, id));
        return '<li><strong>' + from + ' → ' + to + '</strong><dl class="unit-morph-costs">' +
          '<div><dt>Koszt samej przemiany</dt><dd>' + iconCosts(unit.cost) + '</dd></div>' +
          (total ? '<div><dt>Koszt z wcześniejszymi formami</dt><dd>' + iconCosts(total) + '</dd></div>' : '') +
          '</dl>' + (requirements.length ? '<small>Wymagania · ' + requirements.join(', ') + '</small>' : '') + '</li>';
      }));
    return rows.length ? panel('Przemiany jednostki', '<ul class="unit-morphs">' + rows.join('') + '</ul>',
      'Łączny koszt obejmuje wyszkolenie jednostek i wszystkie ich przemiany.') : '';
  }

  function unitUpgradeBudget(race, enabled) {
    const cost = [0, 0, 0, 0];
    for (const id of enabled) addCost(cost, race.groups.research[id].cost);
    return '<strong>Koszt badań</strong>' + costCards(cost);
  }

  function overview(race) {
    const blocks = Object.entries(race.groups).map(([group, rows]) => {
      const entries = Object.entries(rows);
      const featured = entries.find(([code]) => raceUI.artPath(code, { race: race.id, group }));
      const art = featured ? entryArt(race, featured[0]) : raceUI.icon(group);
      return '<a class="race-tile overview-card" href="' + raceHref(race, group) + '">' +
        '<div class="race-tile-art">' + art + '</div><div><strong>' + catalogTitle(race, group) + '</strong><small>' +
        fmt(entries.length) + ' w katalogu</small></div></a>';
    }).join('');
    const hqs = keys(race.groups.buildings).filter(code => race.hq && code.startsWith(race.hq)).sort(collation.compare);
    const hero = hqs.length ? '<section class="race-hero"><div><h3>' + escape(race.groups.buildings[hqs[0]].name.replace(/\s+1 stopnia$/, '')) + ' i rozwój bazy</h3>' +
      '<p>Wybierz budynek, żeby zobaczyć jego produkcję, ulepszenia i wymagania.</p><a class="button primary" href="' +
      raceHref(race, 'base') + '">' + raceUI.icon('buildings') + ' Otwórz panel bazy</a></div><div class="hero-art">' +
      entryArt(race, hqs.at(-1), { large: true, eager: true }) + '</div></section>' : '';
    const tools = [
      [refHref('preset', race.id), 'shield', 'Rozwój bohatera', 'Wybierz profesję i specjalność dostępną dla tej rasy.'],
      [raceHref(race, 'economy'), 'economy', 'Kalkulator wydatków', 'Policz koszty budowy, badań i szkolenia.'],
      [refHref('compare', 'builders'), 'hammer', 'Porównaj budowniczych', 'Zestaw tempo budowy, statystyki i koszty.'],
      [refHref('compare', 'units'), 'units', 'Porównaj jednostki według tieru', 'Zobacz, co poszczególne rasy dostają na danym poziomie siedziby.']
    ];
    const world = race === mapRace ? panel('Scenariusze i kampania', '<div class="overview-grid overview-tools">' +
      ['Campaign', 'Quests', 'Editor'].map(group => '<a class="overview-item" href="' + refHref(group) +
        '">' + raceUI.icon('overview') + ' ' + referenceNames[group] + '</a>').join('') + '</div>') : '';
    return hero + panel('Katalog', '<div class="overview-cards">' + blocks + '</div>') + world +
      (hqs.length ? panel('Rozbudowa siedziby', '<div class="race-tile-grid">' +
        hqs.map(id => entryTile(race, 'buildings', id, race.groups.buildings[id])).join('') + '</div>') +
        panel('Planowanie i porównania', '<div class="overview-grid overview-tools">' + tools.map(([href, icon, title, description]) =>
          '<a class="overview-item" href="' + href + '">' + raceUI.icon(icon) + '<div><strong>' + title +
          '</strong><small>' + description + '</small></div></a>').join('') + '</div>') : '');
  }

  function listView(race, group) {
    const kindOptions = [...new Set(Object.values(race.groups[group]).map(row => row.kind))].sort(compareNames);
    const isUnit = group === 'units';
    const hasCosts = race.hq || Object.values(race.groups[group]).some(row => row.cost.some(Number.isFinite));
    const sources = group === 'research' ? '<label>Budynek<select id="research-source"><option value="">Wszystkie budynki</option>' +
      Object.entries(race.groups.buildings).filter(([code]) => race.production[code]?.some(item => race.groups.research[item.id]))
        .map(([code, row]) => '<option value="' + code + '"' + selected(code, researchSource) + '>' + escape(row.name) + '</option>').join('') +
      '</select></label>' : '';
    const toolbar = '<div class="race-layout-filter race-toolbar" role="group" aria-label="Sposób wyświetlania">' +
      [['graphics', 'Karty graficzne'], ['table', 'Tabela']].map(([value, name]) =>
        '<button type="button" class="button" data-card-display="' + value + '" aria-pressed="' + (cardDisplay() === value) +
        '">' + raceUI.icon(value === 'graphics' ? 'overview' : 'research') + name + '</button>').join('') + '</div>';
    const filters = '<div class="filters"><label>Szukaj<input type="search" id="search" placeholder="Nazwa polska, angielska lub kod" value="' + escape(settings.search) +
      '"></label><label>Rodzaj<select id="kind"><option value="">Wszystkie</option>' + kindOptions.map(kind =>
        '<option value="' + escape(kind) + '"' + selected(kind, settings.kind) + '>' + escape(kind) + '</option>').join('') +
      '</select></label><label>Sortowanie<select id="sort"><option value="order">Kolejność katalogu</option><option value="name"' +
      selected('name', settings.sort) + '>Nazwa A-Z</option>' +
      (hasCosts ? '<option value="cost"' + selected('cost', settings.sort) + '>Łączny koszt ↓</option>' : '') +
      (isUnit ? '<option value="hp"' + selected('hp', settings.sort) + '>Punkty zdrowia ↓</option><option value="damage"' +
        selected('damage', settings.sort) + '>Obrażenia ↓</option><option value="speed"' + selected('speed', settings.sort) + '>Szybkość ↓</option>' : '') +
       '</select></label>' + sources + '</div>' + toolbar;
    return (current.code && race.groups[group][current.code] ?
        (group === 'heroes' ? heroProfile(race, current.code) : detail(race, group, current.code)) : '') + filters +
      '<div id="catalog"></div>';
  }

  function renderCatalog() {
    const { race, tab } = current;
    const tokens = normalized(settings.search).trim().split(/\s+/).filter(Boolean);
    let list = Object.entries(race.groups[tab]).filter(([code, row]) => {
      const haystack = searchable([row.name, row.english, code, row.kind, row.note]);
      const matchesSource = tab !== 'research' || !researchSource ||
        race.tech[code]?.options.some(option => option.parent === researchSource);
      return matchesSource && (!settings.kind || settings.kind === row.kind) && tokens.every(token => haystack.includes(token));
    });
    const summed = cost => cost.includes(null) ? -1 : cost.reduce((a, b) => a + b, 0);
    const statNames = { hp: 'Punkty zdrowia', damage: 'Obrażenia', speed: 'Szybkość' };
    if (settings.sort === 'name') list.sort((a, b) => compareNames(a[1].name, b[1].name));
    if (settings.sort === 'cost') list.sort((a, b) => summed(b[1].cost) - summed(a[1].cost));
    if (statNames[settings.sort]) list.sort((a, b) => (data.entries[b[0]]?.stats?.[statNames[settings.sort]] ?? -1) -
      (data.entries[a[0]]?.stats?.[statNames[settings.sort]] ?? -1));
    const count = '<p class="result-count" role="status">' + itemCount(list.length, keys(race.groups[tab]).length) +
      (isEnglish() ? ' entries' : ' pozycji') + '</p>';
    if (cardDisplay() === 'graphics' && list.length) {
      $('catalog').innerHTML = count + '<div class="race-tile-grid">' +
        list.map(([code, row]) => entryTile(race, tab, code, row)).join('') + '</div>';
      return;
    }
    const unit = tab === 'units';
    const hasCosts = race.hq || Object.values(race.groups[tab]).some(row => row.cost.some(Number.isFinite));
    const rows = list.map(([code, row]) => {
      const stats = data.entries[code]?.stats;
      return '<tr' + (code === current.code ? ' class="selected-row"' : '') + '><th scope="row"><a href="' + raceHref(race, tab, code) +
        '">' + escape(row.name) + '</a><small>' + escape(row.english || code) + (row.english ? ' · ' + code : '') + '</small></th><td>' +
        escape(row.kind) + '</td>' + (unit ? '<td class="numeric">' + fmt(stats?.['Punkty zdrowia']) + '</td><td class="numeric">' +
        fmt(stats?.['Obrażenia']) + '</td><td class="numeric">' + fmt(stats?.['Szybkość']) + '</td>' : '') +
        (hasCosts ? costCells(row.cost) : '') + '</tr>';
    }).join('');
    $('catalog').innerHTML = count +
      (list.length ? table(['Nazwa', 'Rodzaj', ...(unit ? ['PZ', 'Obrażenia', 'Szybkość'] : []), ...(hasCosts ? resources : [])],
        rows, catalogTitle(race, tab)) :
        '<p class="empty">Brak wyników dla tych filtrów.</p>');
  }

  function catalogSearchView() {
    return '<div class="filters"><label>Szukaj w encyklopedii<input type="search" id="catalog-query" ' +
      'placeholder="Nazwa, kod, rasa lub szkoła magii" value="' + escape(catalogSearch.query) +
      '"></label><label>Kategoria<select id="catalog-group"><option value="">Wszystkie kategorie</option>' +
      Object.entries(searchGroups).map(([id, name]) => '<option value="' + id + '"' + selected(id, catalogSearch.group) +
        '>' + escape(name) + '</option>').join('') + '</select></label></div>' +
      '<p id="catalog-search-count" class="result-count" role="status"></p><div id="catalog-search-results"></div>';
  }

  function buildSearchIndex() {
    const rows = [];
    function add(group, title, caption, href, art, terms = []) {
      rows.push({ group, title, caption, href, art, names: [title, window.WBC2_LANGUAGE.english(title)].map(normalized),
        text: searchable([title, caption, ...terms]) });
    }
    for (const race of data.races) {
      for (const group of searchableGroups) {
        for (const [code, row] of Object.entries(race.groups[group] ?? {})) {
          add(group, row.name, [race.name, row.kind, code].filter(Boolean).join(' · '),
            raceHref(race, group, code), () => entryArt(race, code), [row.english]);
        }
      }
    }
    for (const spell of allSpells) add('spells', spell.name, spell.school.name + ' · ' + spellTier(spell.level),
      refHref('Spells', spell.id), () => schoolMark(spell.school), [spell.alias, spell.description]);
    for (const item of heroCatalog.classes) add('classes', item.name, professions[item.profession].name,
      refHref('classes', item.id), () => mechanicsVisual(item.id), [item.description, item.id]);
    for (const rule of Object.values(ruleGroups)) {
      for (const id of rule.ids) add('rules', appendix.get(id).name, rule.name, refHref('Appendix', id), () => mechanicsVisual(rule.art), [id]);
    }
    for (const [group, categories] of Object.entries(data.indexes)) {
      for (const [category, entries] of Object.entries(categories)) {
        for (const row of entries) add(group, row.name, [category, row.text?.split(/(?<=[.!?])\s/)[0]].filter(Boolean).join(' · '), refHref(group, indexEntryKey(category, row, entries)),
          () => mechanicsVisual(indexArt(group, category)), [row.text, row.id]);
      }
    }
    for (const article of data.references.Editor) add('Editor', article.name, referenceNames.Editor,
      refHref('Editor', article.id), () => mechanicsVisual(topicArt.Editor));
    for (const section of Object.values(referenceSections)) {
      for (const [id, desc] of Object.entries(section.topics)) add('tools', referenceNames[id], section.name,
        refHref(id), () => mechanicsVisual(topicArt[id]), [desc]);
    }
    return rows;
  }

  function catalogSearchResults() {
    const query = normalized(catalogSearch.query).trim();
    const category = catalogSearch.group;
    const count = $('catalog-search-count');
    const results = $('catalog-search-results');
    if (!query && !category) {
      count.textContent = '';
      results.innerHTML = '<div class="mechanics-grid">' + Object.entries(referenceSections).map(([id, section]) =>
        mechanicCard(refHref(id), section.art, section.name, section.summary)).join('') + '</div>';
      return;
    }
    searchIndex ??= buildSearchIndex();
    const tokens = query.split(/\s+/);
    const matches = searchIndex.filter(item => (!category || category === item.group) && tokens.every(token => item.text.includes(token)));
    const rank = item => item.names.includes(query) ? 0 : item.names.some(name => name.startsWith(query)) ? 1 : 2;
    matches.sort((a, b) => rank(a) - rank(b) || compareNames(a.title, b.title));
    count.textContent = 'Liczba wyników: ' + matches.length;
    const groups = new Map();
    for (const item of matches) {
      if (!groups.has(item.group)) groups.set(item.group, []);
      groups.get(item.group).push(item);
    }
    const card = item => '<a class="lookup-card" href="' + item.href + '"><span class="lookup-art">' +
      item.art() + '</span><span><strong>' + escape(item.title) + '</strong><small>' + escape(item.caption) + '</small></span></a>';
    results.innerHTML = [...groups].map(([group, items]) => panel(searchGroups[group] + ' · ' + items.length,
      '<div class="lookup-grid">' + items.slice(0, 8).map(card).join('') + '</div>' +
      (items.length > 8 ? '<details class="lookup-more"><summary>Pozostałe wyniki (' + (items.length - 8) +
        ')</summary><div class="lookup-grid">' + items.slice(8).map(card).join('') + '</div></details>' : ''))).join('') ||
      '<p class="empty">Brak wyników. Skróć nazwę lub wybierz wszystkie kategorie.</p>';
  }

  function unitManual(entry, race) {
    return entry.manual?.[race.id] ?? Object.values(entry.manual ?? {})[0];
  }

  const missileRows = data.references.Appendix.find(article => article.id === 'Missile_Combat')
    ?.blocks.find(([type]) => type === 'table')?.[1].slice(1) ?? [];
  const missileChances = missileRows.map(([combat, chance]) => ({
    combat: Number.parseInt(combat.text, 10),
    chance: Number.parseInt(chance.text, 10),
    threshold: combat.text.includes('+')
  }));

  function missileChance(combat) {
    return missileChances.find(row => row.combat === combat || (row.threshold && combat >= row.combat))?.chance;
  }

  const levelTables = data.references.Appendix.find(article => article.id === 'Levels').blocks
    .filter(([type]) => type === 'table').map(([, rows]) => rows);
  const unitLevels = levelTables[0].slice(1).map(([level, experience, medals, title]) => ({
      level: Number(level.text), experience: Number(experience.text), medals: Number(medals.text), title: title.text
    }));
  const heroLevels = levelTables[1].slice(1).map(([level, experience]) => ({
    level: Number(level.text), experience: level.text === '1' ? 0 : Number(experience.text)
  }));
  let heroExperience = 0;

  function heroProgressResult() {
    const level = heroLevels.findLast(rank => rank.experience <= heroExperience);
    const next = heroLevels.find(rank => rank.level === level.level + 1);
    const levelLabel = (!next && heroExperience > level.experience ? '≥ ' : '') + fmt(level.level);
    return '<div class="mechanic-metrics">' +
      '<div><span>Poziom bohatera</span><strong>' + levelLabel + '</strong></div>' +
      '<div><span>Łączne doświadczenie</span><strong>' + fmt(heroExperience) + ' PD</strong></div>' +
      (next ? '<div><span>Do poziomu ' + next.level + '</span><strong>' + fmt(next.experience - heroExperience) +
        ' PD</strong><progress value="' + (heroExperience - level.experience) + '" max="' + (next.experience - level.experience) +
        '" aria-label="Postęp do następnego poziomu"></progress></div>' : '</div>') +
      (next ? '</div>' : '<p class="note">Podręcznik podaje progi do poziomu ' + level.level + ' (' + fmt(level.experience) + ' PD).</p>');
  }

  function heroProgress() {
    return panel('Poziom bohatera z doświadczenia', '<div class="filters mechanic-controls"><label>Łączne PD bohatera' +
      '<input id="hero-experience" type="number" min="0" max="' + Number.MAX_SAFE_INTEGER + '" step="1" inputmode="numeric" value="' +
      heroExperience + '"></label></div><div id="hero-progress-result" aria-live="polite">' + heroProgressResult() +
      '</div><p class="mechanic-source"><a href="' + refHref('Appendix', 'Levels') + '">Tabela poziomów i zasady zdobywania PD</a></p>');
  }

  function heroProfile(race, code) {
    const row = race.groups.heroes[code];
    return '<section class="record" id="record" tabindex="-1"><div class="race-record"><div class="race-artboard">' +
      entryArt(race, code, { large: true, eager: true }) + '</div><div class="record-head"><div><p>Rekord bohatera · ' +
      code + '</p><h3>' + escape(row.name) + '</h3><p>Wartości w scenariuszu zależą od rozwoju konkretnego bohatera.</p>' +
      '</div><div class="record-actions"><a class="button" href="' + raceHref(race, 'heroes') + '">Zamknij profil</a></div>' +
      '<p><a href="' + refHref('classes') + '">Profesje i specjalności</a> · <a href="' +
      refHref('hero-tools') + '">Kalkulatory bohatera</a></p></div></div></section>' + heroProgress() +
      panel('Rekord scenariusza', '<p>' + escape(row.note) + '</p><details><summary>Dane bazowe szablonu</summary>' +
        pairs(Object.fromEntries(['Punkty zdrowia', 'Walka', 'Szybkość', 'Obrażenia', 'Typ obrażeń']
          .map(field => [field, data.entries[code].stats[field]]))) + '</details>');
  }

  const keyStats = [
    ['Punkty zdrowia', 'health'], ['Walka', 'weapons'], ['Obrażenia', 'bow'], ['Szybkość', 'speed']
  ];
  let targetArmor = 2;
  let defenderCombat = null;

  const meleeRows = data.references.Appendix.find(article => article.id === 'Melee_Combat')
    ?.blocks.find(([type]) => type === 'table')?.[1] ?? [];
  const meleeThresholds = new Map(meleeRows.slice(1).map(([difference, ...values]) =>
    [Number(difference.text), values.map(value => Number.parseInt(value.text, 10))]));

  function meleeResult(attacker, defender) {
    const difference = attacker - defender;
    const thresholds = meleeThresholds.get(difference);
    const label = 'Różnica Walki: ' + (difference > 0 ? '+' : '') + fmt(difference);
    if (!thresholds) return '<p>' + label + '. Brak wiersza w tabeli podręcznika.</p>';
    const headings = meleeRows[0].slice(1);
    const rates = [thresholds[0], ...thresholds.slice(1).map((value, i) => value - thresholds[i]),
      100 - thresholds.at(-1)];
    const multipliers = ['4×', '2×', '1×', '0,5×', '1 pkt'];
    return '<p>' + label + '</p><dl class="unit-combat-odds">' + rates.map((value, i) =>
      '<div><dt>' + escape(headings[i]?.text ?? 'Chybienie') + ' · ' + multipliers[i] + '</dt><dd>' +
      fmt(value) + '%<meter min="0" max="100" value="' + value + '" aria-label="' +
      escape(headings[i]?.text ?? 'Chybienie') + '"></meter></dd></div>').join('') + '</dl>';
  }

  function combatHelp(stats, base, ranged) {
    if (!Number.isFinite(stats.Walka)) return '';
    if (ranged) {
      const chance = missileChance(stats.Walka);
      const original = missileChance(base.Walka);
      const value = Number.isFinite(chance) ? '<p><strong>' +
        (Number.isFinite(original) && original !== chance ? '<s>' + fmt(original) + '%</s> ' : '') +
        fmt(chance) + '%</strong> przy Walce ' + fmt(stats.Walka) +
        '</p><meter min="0" max="100" value="' + chance + '" aria-label="Celność według tabeli"></meter>' : '';
      return value + '<p>Tabela ataku pociskami podaje celność bohaterów według ich Walki. Dla tej jednostki wynik jest wartością odniesienia.</p>' +
        '<a href="' + refHref('Appendix', 'Missile_Combat') + '">Tabela walki dystansowej</a>';
    }
    const defender = defenderCombat ?? stats.Walka;
    return '<label class="unit-help-control" for="unit-defender-combat">Walka przeciwnika' +
      '<input id="unit-defender-combat" type="number" min="0" max="9999" step="1" value="' + defender +
      '" data-attacker-combat="' + stats.Walka + '"></label>' +
      '<div id="unit-melee-result" aria-live="polite">' + meleeResult(stats.Walka, defender) + '</div>' +
      '<p>Wyniki są wyliczone z kolejnych progów tabeli walki wręcz. Mnożniki pokazują siłę ciosu przed uwzględnieniem pancerza.</p>' +
      '<a href="' + refHref('Appendix', 'Melee_Combat') + '">Tabela walki wręcz</a>';
  }

  function recruitmentLevel(race, code, stats) {
    const unit = race.groups.units[code];
    if (!unit || unit.kind === 'Tytan' || !race.tech?.[code]?.options.some(option => option.method === 'production')) return null;
    return unitLevel(stats['Premia PD nowej jednostki'] ?? 0);
  }

  function unitLevel(experience) {
    const rank = unitLevels.findLast(item => item.experience <= experience);
    if (!rank) return null;
    return { ...rank, experience, next: unitLevels.find(item => item.level === rank.level + 1) };
  }

  function levelCard(label, rank) {
    if (!rank) return '';
    const progress = rank.next ? '<progress value="' + rank.experience + '" max="' + rank.next.experience +
      '" aria-label="' + escape(label + ': postęp do poziomu ' + rank.next.level) + '"></progress><small>Do poziomu ' +
      rank.next.level + ': ' + fmt(rank.next.experience - rank.experience) + ' PD</small>' :
      '<small>Maksymalny poziom</small>';
    return '<div class="unit-level-card"><strong>' + escape(label) + ' ' + fmt(rank.level) + '</strong> <span>· ' +
      escape(rank.title) + '</span><div>' + fmt(rank.experience) + ' PD · Medale: ' + fmt(rank.medals) +
      '</div>' + progress + '</div>';
  }

  function unitProgression(race, code, stats) {
    const experienceOnSummon = stats['Premia PD przywołanej jednostki'];
    const summoned = experienceOnSummon > 0 && race.groups.units[code]?.kind !== 'Tytan' ? unitLevel(experienceOnSummon) : null;
    return levelCard('Poziom po wyszkoleniu', recruitmentLevel(race, code, stats)) +
      levelCard('Poziom po przywołaniu (Brama)', summoned);
  }

  function supportsLevels(race, code) {
    const unit = race.groups.units[code];
    return unit && (race !== mapRace || unit.kind === 'Ze świątyni') &&
      unit.kind !== 'Tytan' && !code.startsWith('AT') &&
      Number.isFinite(data.entries[code]?.stats?.Walka) && unitLevels.length > 0;
  }

  function previewLevel(race, code, stats) {
    if (!supportsLevels(race, code)) return null;
    const manual = selectedLevels.get(race.id + '/' + code);
    return unitLevels.find(rank => rank.level === manual) ??
      recruitmentLevel(race, code, stats) ?? unitLevels[0];
  }

  function levelPicker(race, code, stats) {
    const rank = previewLevel(race, code, stats);
    if (!rank) return '';
    const manual = selectedLevels.get(race.id + '/' + code) ?? 0;
    return '<div class="unit-level-picker"><label for="unit-preview-level">Poziom podglądu</label>' +
      '<select id="unit-preview-level"><option value="0"' + selected(0, manual) + '>Automatyczny (' + (recruitmentLevel(race, code, stats) ?? unitLevels[0]).level +
      ')</option>' + unitLevels.map(item => '<option value="' + item.level + '"' + selected(item.level, manual) +
      '>' + item.level + ' · ' + escape(item.title) + '</option>').join('') + '</select>' +
      '<small id="unit-level-note">' + levelNote(rank) + '</small></div>' +
      '<details class="unit-retinue"><summary>Świta bohatera</summary>' +
      '<p>Świtę można zabrać do kolejnego scenariusza. Zwykła jednostka potrzebuje co najmniej dwóch medali i musi przeżyć scenariusz. ' +
      'Generałowie i sojusznicy mogą dołączyć do świty na dowolnym poziomie.</p></details>';
  }

  function levelNote(rank) {
    return 'Medale: ' + fmt(rank.medals) + ' · Premie poziomu do zdrowia, Walki, szybkości i obrażeń.';
  }

  function unitPreview(race, code, stats, enabled) {
    const model = upgradesModel.preview(race, code, enabled, stats);
    const rank = previewLevel(race, code, model.values);
    return levelStats.apply(model, rank?.medals);
  }

  function unitSummary(stats) {
    return keyStats.filter(([name]) => Number.isFinite(stats[name])).map(([name, icon]) =>
      '<div><dt>' + raceUI.icon(icon) + ' ' + escape(name) + '</dt><dd>' + fmt(stats[name]) + '</dd></div>').join('');
  }

  function damageEstimate(damage) {
    const multiplier = upgradesModel.armorMultiplier(targetArmor);
    return fmt(damage * multiplier / 100) + ' · ' + fmt(multiplier) + '% obrażeń bazowych';
  }

  function attackDetails(race, code, entry, stats, enabled) {
    const manualRange = unitManual(entry, race)?.['Zas. pocisków'];
    const rangeLabel = manualRange && manualRange !== '-' && manualRange !== '—' ? manualRange : '';
    const canUnlock = code === 'AMIX' && race.groups.research?.PTHA;
    const ranged = code === 'AMIX' ? Boolean(enabled?.has('PTHA')) : Boolean(rangeLabel || stats['Zasięg pocisku'] || stats['Pocisk (kod gry)']);
    const targets = entry.help?.find(line => /^(?:tylko )?przeciwko (?:celom|budynkom)/i.test(line));
    const fields = {
      ...(canUnlock && !ranged ? { 'Atak dystansowy': 'Po ulepszeniu „' + canUnlock.name + '”' } : {}),
      ...(targets ? { 'Dozwolone cele': targets.charAt(0).toUpperCase() + targets.slice(1) } : {})
    };
    return { ranged, rangeLabel, html: keys(fields).length ? '<section class="unit-attack"><h4>Atak i zasięg</h4>' + pairs(fields) + '</section>' : '' };
  }

  function damageHelp(stats) {
    return Number.isFinite(stats.Obrażenia) && stats.Obrażenia > 0 ? '<div class="unit-damage"><label for="unit-target-armor">Pancerz celu dla tego typu obrażeń</label>' +
      '<select id="unit-target-armor" data-attack-damage="' + stats.Obrażenia + '">' +
      data.damageMultiplier.map((_, value) => '<option value="' + value + '"' + selected(value, targetArmor) + '>' + value + '</option>').join('') +
      '</select><p><strong id="unit-damage-value" aria-live="polite">' + damageEstimate(stats.Obrażenia) + '</strong></p>' +
      '<small>Przy celnym trafieniu. Wynik uwzględnia wyłącznie pancerz celu.</small></div>' : '';
  }

  function unitStats(race, code, model, enabled) {
    const groups = [
      ['Walka', ['Punkty zdrowia', 'Walka', 'Obrażenia', 'Typ obrażeń', 'Zasięg pocisku', 'Szansa natychmiastowego zabójstwa',
        'Premia do odporności na efekty', 'Tempo regeneracji zdrowia']],
      ['Ruch i widoczność', ['Szybkość', 'Ruch', 'Zasięg widzenia (wartość gry)', 'Rozmiar', 'Charakter']],
      ['Rekrutacja i budowanie', ['Czas szkolenia (s)', 'Punkty tworzenia (rekord gry)', 'Punkty armii', 'Budowanie',
        'Tempo szkolenia', 'Tempo budowania', 'Premia PD nowej jednostki', 'Premia PD przywołanej jednostki',
        'Poziom po rekrutacji', 'Medale po rekrutacji']],
      ['Magia i przejmowanie', ['Pula many', 'Regeneracja many (wartość gry)', 'Premia do magii',
        'Tempo regeneracji many', 'Tempo przejmowania']]
    ];
    const labels = {
      'Zasięg widzenia (wartość gry)': 'Zasięg widzenia',
      'Punkty tworzenia (rekord gry)': 'Punkty tworzenia',
      'Czas szkolenia (s)': 'Czas szkolenia'
    };
    const explanations = {
      'Walka': 'Wpływa na wynik ataku. Przy walce wręcz liczy się różnica Walki obu stron.',
      'Obrażenia': 'Bazowa siła ataku przed uwzględnieniem pancerza celu.',
      'Zasięg pocisku': 'Maksymalny dystans, z którego jednostka może rozpocząć atak pociskiem.',
      'Szansa natychmiastowego zabójstwa': 'Szansa Zabójcy na natychmiastowe zabicie kwalifikującego się celu. Każde z dwóch badań zwiększa ją o 3 punkty procentowe.',
      'Punkty zdrowia': 'Maksymalna liczba punktów zdrowia jednostki.',
      'Zasięg widzenia (wartość gry)': 'Zasięg, w którym jednostka odsłania teren.',
      'Punkty armii': 'Tyle miejsca jednostka zajmuje w limicie armii.',
      'Punkty tworzenia (rekord gry)': 'Koszt rozstawienia jednostki przy użyciu punktów tworzenia.',
      'Budowanie': 'Wartość umiejętności budowania z rekordu jednostki.',
      'Poziom po rekrutacji': 'Przeliczony z premii PD na podstawie tabeli poziomów jednostek.',
      'Pula many': 'Maksymalna pula many jednostki.',
      'Regeneracja many (wartość gry)': 'Wartość z konfiguracji bez potwierdzonego przeliczenia na manę na sekundę.'
    };
    const attack = attackDetails(race, code, data.entries[code], model.values, enabled);
    const values = { ...model.values };
    if (attack.ranged && values['Zasięg pocisku'] == null && attack.rangeLabel) values['Zasięg pocisku'] = attack.rangeLabel;
    const rank = recruitmentLevel(race, code, values);
    if (rank) {
      values['Poziom po rekrutacji'] = rank.level;
      values['Medale po rekrutacji'] = rank.medals;
    }
    const hidden = new Set(['Pocisk (kod gry)', 'Mana (pula / regeneracja w konfiguracji)']);
    if (!attack.ranged) hidden.add('Zasięg pocisku');
    const grouped = new Set(groups.flatMap(([, fields]) => fields));
    const remaining = keys(values).filter(field => !grouped.has(field) && !hidden.has(field));
    if (remaining.length) groups.push(['Pozostałe', remaining]);
    const renderStat = field => {
      const value = values[field];
      const base = model.base[field];
      const isPercent = upgradesModel.percentageFields.has(field);
      const suffix = isPercent ? '%' : field === 'Czas szkolenia (s)' ? ' s' : '';
      const changed = Number.isFinite(base) && Number.isFinite(value) && value !== base;
      const scale = changed ? Math.max(base, value, 1) : 1;
      const sign = value > base ? '+' : '−';
      const difference = changed ? fmt(Math.abs(value - base)) : '';
      const extra = {
        Walka: () => combatHelp(values, model.base, attack.ranged),
        Obrażenia: () => damageHelp(values)
      };
      const label = labels[field] ?? field;
      const help = explanations[field] ? '<details class="unit-stat-help" data-stat-help="' + escape(field) +
        '"><summary aria-label="' + escape('Wyjaśnienie: ' + label) + '">?</summary><div class="unit-stat-help-body"><p>' +
        escape(explanations[field]) + '</p>' + (extra[field]?.() ?? '') + '</div></details>' : '';
      return '<div' + (changed ? ' class="unit-stat-changed"' : '') + '><dt>' + escape(labels[field] ?? field) +
        help + '</dt><dd>' +
        (changed ? '<s title="Wartość bazowa">' + fmt(base) + suffix + '</s><strong>' + fmt(value) + suffix + '</strong>' +
          '<small>' + sign + difference + (isPercent ? (isEnglish() ? ' pp' : ' p.p.') : '') + '</small>' +
          '<span class="unit-stat-bar" aria-hidden="true"><span style="width:' + value / scale * 100 +
          '%"></span><i style="left:' + base / scale * 100 + '%"></i></span>' :
          escape(field === 'Typ obrażeń' ? damageTypeName(value) : value) + suffix) + '</dd></div>';
    };
    const sections = groups.map(([name, fields]) => {
      const available = fields.filter(field => values[field] != null && !hidden.has(field));
      return available.length ? '<section class="unit-stat-section"><h4>' + name + '</h4><dl class="pairs unit-stat-pairs">' +
        available.map(renderStat).join('') + '</dl></section>' : '';
    }).join('');
    const notes = model.notes.length ? '<div class="unit-effect-notes"><h4>Efekty sytuacyjne i odblokowania</h4><ul>' +
      model.notes.map(note => '<li><strong>' + escape(note.name) + '</strong>' +
        (note.description ? ' · ' + escape(note.description) : '') + '</li>').join('') + '</ul></div>' : '';
    return sections + attack.html + notes;
  }

  function visualArmor(entry, base = entry.armor) {
    return '<div class="race-defense">' + data.armor.map((name, i) => {
      const multiplier = upgradesModel.armorMultiplier(entry.armor[i]);
      const original = upgradesModel.armorMultiplier(base[i]);
      const changed = original !== multiplier;
      const state = multiplier > 100 ? 'vulnerable' : multiplier < 100 ? 'resistant' : 'neutral';
      return '<div class="' + state + '"><span>' + raceUI.icon(['bow', 'weapons', 'hammer', 'fire', 'magic'][i]) + ' ' + damageTypeName(name) +
        '</span><strong>' + (changed ? '<s>' + original + '%</s> ' : '') +
        (multiplier == null ? '—' : multiplier + '%') + '</strong><meter min="0" max="150" value="' +
        (multiplier ?? 0) + '" aria-label="' + damageTypeName(name) + ' · procent bazowych obrażeń"></meter></div>';
    }).join('') + '</div>';
  }

  function armorTable(entry, base = entry.armor) {
    return table(['Typ obrażeń', 'Pancerz', 'Przy celnym trafieniu', 'Względem bazowych'], data.armor.map((name, i) => {
      const value = entry.armor[i];
      const multiplier = upgradesModel.armorMultiplier(value);
      const original = upgradesModel.armorMultiplier(base[i]);
      const word = multiplier > 100 ? 'Podatność' : multiplier === 100 ? 'Neutralny' : multiplier === 0 ? 'Odporność całkowita' :
        multiplier < 100 ? 'Odporność' : '—';
      return '<tr><th scope="row">' + damageTypeName(name) + '</th><td class="numeric">' + (base[i] === value ? '' : '<s>' + fmt(base[i]) + '</s> ') +
        fmt(value) + '</td><td class="numeric">' + (original === multiplier ? '' : '<s>' + original + '%</s> ') +
        (multiplier == null ? '—' : multiplier + '%') + '</td><td>' + word + '</td></tr>';
    }).join(''), 'Pancerz i podatności');
  }

  function unitArmor(original, model) {
    const adjusted = { armor: model.armor };
    return profileArmor(adjusted, original);
  }

  function profileArmor(entry, base = entry.armor) {
    return visualArmor(entry, base) + '<details id="profile-armor-table"><summary>Tabela pancerza</summary>' +
      armorTable(entry, base) + '</details>';
  }

  function researchUnits(race, id) {
    const groups = new Map();
    for (const [code, row] of Object.entries(race.groups.units)) {
      const match = comparisonData.research(race, code).find(item => item.id === id);
      if (!match) continue;
      if (!groups.has(match.label)) groups.set(match.label, []);
      groups.get(match.label).push(entryTile(race, 'units', code, row));
    }
    return groups.size ? panel('Powiązane jednostki', [...groups].map(([label, cards]) =>
      '<h4>' + escape(label) + ' · ' + cards.length + '</h4><div class="race-tile-grid">' + cards.join('') + '</div>').join(''),
      'Otwórz profil jednostki, aby sprawdzić wymagania i wpływ badania na jej statystyki.') : '';
  }

  function detail(race, group, code) {
    const row = race.groups[group][code];
    const entry = data.entries[code] ?? {};
    const node = race.tech?.[code];
    const docs = unitManual(entry, race);
    const stats = { ...entry.stats };
    const isMap = race === mapRace;
    if (isMap && row.kind !== 'Ze świątyni') {
      delete stats['Czas szkolenia (s)'];
      delete stats['Czas budowy (wartość bazowa)'];
      delete stats['Punkty tworzenia (rekord gry)'];
      if (!stats.Obrażenia) delete stats['Typ obrażeń'];
    }
    if (data.times[race.id]?.[code] !== undefined) stats['Czas szkolenia (s)'] = data.times[race.id][code];
    const playable = Boolean(race.hq);
    const isUnit = Boolean(entry.unit);
    const enabled = isUnit && playable ? unitSelection(race, code) : null;
    const upgrades = enabled ? unitResearch(race, code, enabled) : '';
    const model = isUnit ? unitPreview(race, code, stats, enabled) : null;
    const morphs = isUnit && playable && group === 'units' ? unitMorphs(race, code) : '';
    if (!isUnit) delete stats['Pocisk (kod gry)'];
    const hasArtboard = playable || Boolean(raceUI.artPath(code, { race: race.id, group }));
    const artboard = hasArtboard ? '<div class="race-artboard">' +
      entryArt(race, code, { large: true, eager: true }) + '</div>' : '';
    const profile = '<div id="record" class="record catalog-profile" tabindex="-1">' + (hasArtboard ? '<div class="race-record">' + artboard + '<div>' : '') +
      '<div class="record-head"><div><p>' + escape(row.kind) +
      ' · ' + code + '</p><h3>' + escape(row.name) + '</h3>' +
      (!isEnglish() && row.english && row.english !== row.name ? '<p>' + escape(row.english) + '</p>' : '') +
      '</div><div class="record-actions">' +
      (group === 'units' && stats.Obrażenia > 0 ? '<a class="button" href="' +
        refHref('combat', race.id + '/' + code) + '">Sprawdź atak na wybrany cel</a>' : '') +
      (playable && group === 'buildings' ? '<a class="button" href="' + raceHref(race, 'base', code) + '">Panel budynku</a>' : '') +
      '<a class="button" href="' + raceHref(race, group) + '">Zamknij profil</a></div></div>' +
      (playable || row.cost.some(Number.isFinite) ? costCards(row.cost) : '') + (isUnit ?
        '<dl class="unit-summary" id="unit-summary">' + unitSummary(model?.values ?? stats) + '</dl>' +
        '<div id="unit-progression" class="unit-progression" aria-live="polite">' +
        unitProgression(race, code, model.values) + '</div>' + levelPicker(race, code, model.values) : '') +
        (hasArtboard ? '</div></div>' : '');
    const accessOptions = node?.options.filter(option => !morphs || option.method !== 'morph') ?? [];
    const morphOnly = Boolean(morphs && node?.options.length && !accessOptions.length);
    const needs = !morphOnly && node?.requires.length ? '<p><strong>Wymagania bezpośrednie</strong></p><ul>' +
      node.requires.map(need => '<li>' + linkEntry(race, need) + '</li>').join('') + '</ul>' : '';
    const options = accessOptions.length ? '<p><strong>Sposoby dostępu</strong></p><ul>' + accessOptions.map(option => {
      const gate = /^[1-4]$/.test(option.gate ?? '') ? ' · siedziba ' + (Number(option.gate) + 1) + '. stopnia' :
        option.gate === 'H' ? ' · zależne od bohatera' : option.gate === 'L' ? ' · tytan' : '';
      return '<li>' + methodNames[option.method] + (option.parent ? ' · ' + linkEntry(race, option.parent) : '') +
        (option.count > 1 ? ' × ' + option.count : '') + gate + '</li>';
    }).join('') + '</ul>' : '';
    const products = race.production?.[code] ?? [];
    const temple = isMap && Object.keys(templeUnits).find(id => templeUnits[id].includes(code));
    const templeLinks = !isMap ? '' : temple ? '<p><strong>Miejsce rekrutacji</strong> · ' + linkEntry(race, temple) + '</p>' :
      templeUnits[code] ? '<p>Po przejęciu tej świątyni możesz szkolić:</p><div class="race-tile-grid">' +
        templeUnits[code].map(id => entryTile(race, 'units', id, race.groups.units[id])).join('') + '</div>' :
        code === 'BMSH' || code === 'BZMA' ? '<p><a href="' + refHref('Quests') + '">Lista zadań tego typu obiektów</a></p>' : '';
    const availability = needs + options + (row.note && !morphOnly ? '<p>' + escape(row.note) + '</p>' : '') +
      (!playable && products.length ? '<p><strong>Produkcja, rozbudowa i badania</strong></p><ul class="linked-list">' +
        products.map(item => '<li>' + linkEntry(race, item.id) + '</li>').join('') + '</ul>' : '') + templeLinks + summonLinks(race, code);
    const commands = playable && products.length ? panel('Dostępne akcje', '<div class="race-groups">' +
      ['units', 'buildings', 'research'].map(kind => buildingCommands(race, code, kind)).join('') + '</div>') : '';
    const statPanel = keys(stats).length ? panel(isUnit ? 'Statystyki jednostki' : 'Statystyki bazowe',
      isUnit ? '<div id="unit-stat-values" aria-live="polite">' +
        unitStats(race, code, model, enabled) + '</div>' : pairs(stats),
      model && playable ? 'Przekreślona liczba oznacza wartość bazową.' : '') : '';
    const defense = entry.armor ? panel('Pancerz, odporności i podatności',
      model ? '<div id="unit-armor-values">' + unitArmor(entry.armor, model) + projectileDefense(race, code, enabled) + '</div>' :
        profileArmor(entry),
      'Procent obrażeń po uwzględnieniu pancerza celu.') : '';
    const access = availability ? panel('Dostępność i zależności', availability) : '';
    const description = entry.help?.length ? panel('Opis w grze',
      '<ul>' + entry.help.map(text => '<li>' + escape(text) + '</li>').join('') + '</ul>') : '';
    const explanation = upgradesModel.explanations[code] ?
      panel('Jak działa ulepszenie', '<p>' + escape(upgradesModel.explanations[code]) + '</p>') : '';
    const manual = docs ? panel('Podręcznik', '<details><summary>Dane jednostki według podręcznika</summary>' +
      pairs(docs) + '</details>') : '';
    const primary = statPanel + (isUnit ? '<div id="unit-status-panel">' + unitStatusPanel(code, enabled) + '</div>' +
      specialEffectsPanel(code) : access) + manual;
    const secondary = morphs + defense + upgrades + (isUnit ? access : '') + description + explanation;
    const columns = [primary, secondary].filter(Boolean).map(html => '<div class="profile-column">' + html + '</div>').join('');
    return profile + (isMine(code) ? mineProfile(code) : '') + commands +
      '<div class="detail-grid">' + columns + '</div>' +
      (playable && group === 'research' ? researchUnits(race, code) : '') + '</div>';
  }

  function statusLabel(id) {
    const [name, seconds, description] = battle.statuses[id];
    return '<strong>' + escape(name) + '</strong> · ' + statusDuration(seconds) + ' <span>' + escape(description) + '</span>';
  }

  function specialEffectsPanel(code) {
    const notes = [...battle.specialAttack(code), ...battle.specialEffects(code)];
    return notes.length ? panel('Efekty specjalne jednostki', '<ul>' + notes.map(note => '<li>' + escape(note) + '</li>').join('') + '</ul>') : '';
  }

  function projectileDefense(race, code, enabled) {
    const note = battle.missileResistance(code);
    if (note) return '<p class="note">' + escape(note) + '</p>';
    if (code !== 'AOIX' || !race.groups.research.PNOP) return '';
    return '<p class="note"><strong>' + (enabled?.has('PNOP') ? 'Aktywna odporność od pocisków' : 'Odporność po badaniu') +
      '</strong> · ' + linkEntry(race, 'PNOP') + '</p><p class="note">' + escape(upgradesModel.explanations.PNOP) + '</p>';
  }

  const statusDuration = seconds => seconds >= 60 ? fmt(seconds / 60) + ' min' : fmt(seconds) + ' s';

  function unitStatusPanel(code, upgrades) {
    const { inflicts, immunity, conditional } = battle.conditions(code, upgrades);
    if (!inflicts.length && !immunity.length && !conditional.length) return '';
    return panel('Statusy i odporności',
      (inflicts.length ? '<h4>Nakłada</h4><ul>' + inflicts.map(id => '<li>' + statusLabel(id) + '</li>').join('') + '</ul>' : '') +
      (conditional.length ? '<h4>Po badaniu „Wścieklizna”</h4><ul>' +
        conditional.map(id => '<li>' + statusLabel(id) + '</li>').join('') + '</ul>' : '') +
      (immunity.length ? '<h4>Odporność całkowita</h4><ul>' +
        immunity.map(id => '<li>' + escape(battle.statuses[id][0]) + '</li>').join('') + '</ul>' : '') +
      '<a href="' + refHref('statuses') + '">Tabela statusów</a>');
  }

  function statusOverview() {
    const unitRows = new Map();
    for (const race of data.races) {
      for (const code of keys(race.groups.units)) if (!unitRows.has(code)) unitRows.set(code, race);
    }
    const rows = Object.entries(battle.statuses).map(([id, [name, duration, description]]) => {
      const users = [...unitRows].filter(([code]) => {
        const conditions = battle.conditions(code);
        return conditions.inflicts.includes(id) || conditions.conditional.includes(id);
      }).map(([code, race]) => '<li>' + linkEntry(race, code) + (code === 'AOCX' ? ' · Po badaniu „Wścieklizna”' : '') + '</li>');
      return '<tr><th scope="row">' + escape(name) + '</th><td>' + statusDuration(duration) + '</td><td>' +
        escape(description) + '</td><td><ul class="linked-list">' + users.join('') + '</ul></td></tr>';
    }).join('');
    return panel('Statusy i odporności', table(['Efekt', 'Czas działania', 'Działanie', 'Jednostki nakładające efekt'], rows, 'Tabela statusów'),
      'Czasy według instrukcji Warlords Battlecry II. Odporności potwierdzone dla jednostki są widoczne w jej profilu.');
  }

  function resourceShares(cost) {
    const total = cost.reduce((sum, value) => sum + value, 0);
    return total && cost.every(Number.isFinite) ? cost.map(value => value / total * 100) : null;
  }

  function economyReference(race) {
    const stages = race.economy.stages;
    const percentageCells = shares => resources.map((_, i) =>
      '<td class="numeric resource-' + i + '">' + (shares ? percent.format(shares[i] / 100) : '—') + '</td>').join('');
    const bars = shares => shares ? '<div class="resource-bar" aria-hidden="true">' + shares.map((value, i) =>
      '<span class="resource-' + i + '" style="width:' + value + '%"></span>').join('') + '</div>' : '';
    const columns = resources;
    const labelStage = index => stageNames[index] ?? 'Cała gra';
    const uniqueRows = rows => [...new Map(rows.map(row => [row.category + '/' + row.id, row])).values()];
    const averageShares = rows => {
      const shares = rows.map(row => resourceShares(row.cost)).filter(Boolean);
      return shares.length ? columns.map((_, i) =>
        shares.reduce((sum, item) => sum + item[i], 0) / shares.length) : null;
    };
    const explanation = '<p class="note economy-note">Każda pozycja liczy się tak samo. Najpierw przeliczam jej koszt na udziały ' +
      'złota, metalu, kamienia i kryształu, potem uśredniam te udziały w danej kategorii. ' +
      'Wiersz „Cała gra” uwzględnia każdą pozycję z modelu etapów tylko raz. Rzeczywiste proporcje armii zależą od jej składu.</p>';

    const profile = (name, rows) => {
      const shares = averageShares(rows);
      return '<div class="economy-profile"><h5>' + name + '</h5>' + bars(shares) + '<dl>' +
        columns.map((resource, i) => '<div class="resource-' + i + '"><dt>' + resource + '</dt><dd>' +
          (shares ? percent.format(shares[i] / 100) : '—') + '</dd></div>').join('') + '</dl></div>';
    };
    const combined = [...stages, uniqueRows(stages.flat())].map((rows, i) =>
      '<section class="economy-stage-pair"><h4>' + labelStage(i) + '</h4><div class="economy-profile-pair">' +
      profile('Wszystko', rows) + profile('Tylko armia', rows.filter(row => row.category === 'armia')) + '</div></section>').join('');
    const comparison = panel('Łączone statystyki + armia', '<div class="economy-combined">' + combined + '</div>',
      'Wszystko obejmuje budynki, ulepszenia i armię. Każdy profil sumuje się do 100% przed zaokrągleniem.');

    return explanation + comparison + Object.entries(economyCategories).map(([category, name]) => {
      const byStage = stages.map(stage => stage.filter(row => row.category === category));
      const all = uniqueRows(byStage.flat());
      const summary = [...byStage, all].map((rows, stage) => {
        const averages = averageShares(rows);
        return '<tr' + (stage === stages.length ? ' class="economy-overall"' : '') + '><th scope="row">' +
          labelStage(stage) + bars(averages) + '</th>' + percentageCells(averages) + '</tr>';
      }).join('');
      const details = all.map(row => {
        const activeStages = stageNames.filter((_, i) => byStage[i].some(item => item.id === row.id));
        return '<tr><th scope="row">' + linkEntry(race, row.id) +
          (row.note ? '<small>' + escape(row.note) + '</small>' : '') + '</th><td>' + activeStages.join(', ') +
          '</td>' + percentageCells(resourceShares(row.cost)) + '</tr>';
      }).join('');
      return panel(name, table(['Etap', ...columns], summary, 'Proporcje surowców · ' + name, 'economy-summary') +
        '<details class="economy-entries"><summary>Proporcje poszczególnych pozycji</summary>' +
        table(['Pozycja', 'Etapy', ...columns], details, 'Pozycje · ' + name) + '</details>');
    }).join('');
  }

  function economyPlan(race) {
    if (!economyPlans.has(race.id)) {
      economyPlans.set(race.id, {
        stage: 0, stock: [0, 0, 0, 0],
        stages: race.economy.stages.map(rows => rows.map(row => ({ ...row, enabled: true, quantity: row.qty })))
      });
    }
    return economyPlans.get(race.id);
  }

  function plannedCost(row) {
    const cost = [0, 0, 0, 0];
    if (row.enabled) addCost(cost, row.cost, row.quantity);
    return cost;
  }

  function plannedCostLabel(row) {
    return row.enabled && row.quantity ? iconCosts(plannedCost(row)) : '—';
  }

  function economyTotals(rows) {
    const categories = Object.fromEntries(Object.keys(economyCategories).map(key => [key, [0, 0, 0, 0]]));
    const total = [0, 0, 0, 0];
    for (const row of rows) addCost(categories[row.category], plannedCost(row));
    for (const cost of Object.values(categories)) addCost(total, cost);
    return { categories, total };
  }

  function economyBudget(total) {
    const shares = resourceShares(total);
    const graph = shares ? '<div class="resource-bar" aria-hidden="true">' + shares.map((share, i) =>
      '<span class="resource-' + i + '" style="width:' + share + '%"></span>').join('') + '</div>' : '';
    return '<dl class="cost-grid economy-budget">' + total.map((value, i) =>
      '<div class="resource-' + i + '"><dt>' + raceUI.icon(resourceIcons[i]) + ' ' + resources[i] +
      '</dt><dd>' + fmt(value) + (shares ? '<small>' + percent.format(shares[i] / 100) + '</small>' : '') + '</dd></div>'
    ).join('') + '</dl>' + graph;
  }

  function stockBalance(plan, total) {
    return '<dl class="stock-balance">' + resources.map((name, i) => {
      const net = total[i] == null || plan.stock[i] == null ? null : plan.stock[i] - total[i];
      const result = net == null ? 'Brak danych' : net < 0 ? 'Brakuje ' + fmt(-net) : net > 0 ? 'Zostanie ' + fmt(net) : 'Dokładnie wystarczy';
      return '<div><dt>' + raceUI.icon(resourceIcons[i]) + ' ' + name + '</dt><dd class="' +
        (net < 0 ? 'stock-short' : 'stock-covered') + '">' + result + '</dd></div>';
    }).join('') + '</dl>';
  }

  function economySummary(plan) {
    const allStages = plan.stage === stageNames.length;
    const rows = allStages ? plan.stages.flat() : plan.stages[plan.stage];
    const { categories, total } = economyTotals(rows);
    const breakdown = allStages ? plan.stages.map((stage, i) => [stageNames[i], economyTotals(stage).total]) :
      Object.entries(categories).map(([key, cost]) => [economyCategories[key], cost]);
    return economyBudget(total) + table([allStages ? 'Etap' : 'Kategoria', ...resources],
      breakdown.map(([name, cost]) => '<tr><th scope="row">' + name + '</th>' + costCells(cost) + '</tr>').join(''),
      allStages ? 'Wydatki według etapu' : 'Wydatki według kategorii') +
      '<h4>Bilans po opłaceniu planu</h4><div id="stock-balance">' + stockBalance(plan, total) + '</div>';
  }

  function economyEditor(race, rows) {
    return Object.entries(economyCategories).map(([category, name]) => {
      const entries = rows.map((row, i) => {
        if (row.category !== category) return '';
        const title = escape(row.label);
        const toggle = '<input type="checkbox" data-economy-toggle="' + i + '" aria-label="Uwzględnij ' + title +
          '"' + (row.enabled ? ' checked' : '') + '>';
        const quantity = category === 'badania' ? '1' :
          '<input type="number" min="0" max="9999" step="1" inputmode="numeric" data-economy-quantity="' + i +
          '" aria-label="Liczba sztuk: ' + title + '" value="' + row.quantity + '"' + (row.enabled ? '' : ' disabled') + '>';
        const note = row.note ? '<small>' + escape(row.note) + '</small>' : '';
        return '<tr class="economy-item"><td>' + toggle + '</td><th scope="row"><div class="economy-entry">' +
          entryArt(race, row.id) + '<div>' + linkEntry(race, row.id) + note + '</div></div></th><td>' + quantity +
          '</td><td>' + iconCosts(row.cost) + '</td><td id="economy-item-cost-' + i + '">' +
          plannedCostLabel(row) + '</td></tr>';
      }).join('');
      return entries ? panel(name, table(['Wlicz', 'Pozycja', 'Ilość', 'Za sztukę', 'Koszt w planie'], entries, 'Plan: ' + name)) : '';
    }).join('');
  }

  function economy(race) {
    const plan = economyPlan(race);
    const allStages = plan.stage === stageNames.length;
    const stages = [...stageNames, 'Cała gra'].map((name, i) =>
      '<button class="button" type="button" data-economy-stage="' + i + '" aria-pressed="' + (i === plan.stage) +
      '">' + name + '</button>').join('');
    return minePanel(race) + '<section class="panel economy-planner"><div class="section-head"><h3>Kalkulator wydatków</h3>' +
      '<p>Zmień ilość lub odznacz pozycję. Koszt i proporcje surowców przeliczą się od razu.</p></div>' +
      '<div class="economy-toolbar"><div class="economy-stage-switch" role="group" aria-label="Etap gry">' + stages +
      '</div><button class="button" type="button" id="economy-reset"' + (allStages ? ' hidden' : '') +
      '>Przywróć ilości etapu</button></div>' +
      '<p id="economy-stage-note" class="note economy-stage-note">' + economyStageNote(allStages) + '</p>' +
      '<details class="stock-editor"><summary>Posiadane surowce</summary><p>Wpisz stan magazynu. Bilans porówna go z kosztem wybranego etapu lub całej gry.</p><div class="stock-fields">' +
      resources.map((name, i) => '<label>' + name + '<input data-stock="' + i + '" type="number" min="0" max="999999999" step="1" value="' +
        (plan.stock[i] ?? '') + '"></label>').join('') + '</div></details>' +
      '<div id="economy-plan-summary" aria-live="polite">' + economySummary(plan) + '</div></section>' +
      '<div id="economy-editor">' + (allStages ? '' : economyEditor(race, plan.stages[plan.stage])) + '</div>' +
      '<details class="panel economy-entries"><summary>Średnie proporcje dla pozycji katalogowych</summary>' +
      economyReference(race) + '</details>';
  }

  const minePlans = new Map();
  const mineCrews = new Map();
  const isMine = code => /^BR[CGMS][0-2]$/.test(code);

  function mineProfile(code) {
    const input = '<label>Robotnicy w kopalni<select id="profile-mine-workers">' +
      optionList(Array.from({ length: 9 }, (_, i) => [i, String(i)]), mineCrews.get(code) ?? 0) +
      '</select></label>';
    return panel('Wydobycie kopalni', '<div class="profile-mine"><div class="filters">' + input +
      '</div><div id="profile-mine-result" aria-live="polite">' + mineProfileResult(code) + '</div></div>',
      'Wydobycie po przejęciu kopalni. Badania dochodu i wiele kopalni można uwzględnić w zakładce Ekonomia wybranej rasy.');
  }

  function mineProfileResult(code) {
    const workers = mineCrews.get(code) ?? 0;
    const level = Number(code.at(-1));
    const counts = [0, 0, 0];
    counts[level] = 1;
    const base = battle.mineIncome(counts, 0, 0);
    const total = battle.mineIncome(counts, workers, 0);
    return mechanicMetrics({
      'Dochód bazowy / min': fmt(base),
      'Premia robotników / min': '+' + fmt(total - base),
      'Dochód / min': fmt(total)
    });
  }
  function minePlan(race) {
    if (!minePlans.has(race.id)) {
      minePlans.set(race.id, {
        counts: resources.map(() => [1, 0, 0]), workers: resources.map(() => 0), research: '', interval: 5
      });
    }
    return minePlans.get(race.id);
  }

  function minePanel(race) {
    const plan = minePlan(race);
    const research = Object.keys(battle.incomeRanks).filter(id => race.groups.research[id]);
    const countField = (resource, field, value, max) => '<input type="number" min="0" max="' + max +
      '" step="1" value="' + value + '" data-mine-resource="' + resource + '" data-mine-field="' + field +
      '" aria-label="' + escape(resources[resource] + ' · ' + (field === 'workers' ? 'Robotnicy w kopalniach' : 'Poziom ' + (field + 1))) + '">';
    const rows = resources.map((name, i) => '<tr><th scope="row">' + escape(name) + '</th>' +
      plan.counts[i].map((count, level) => '<td>' + countField(i, level, count, 99) + '</td>').join('') +
      '<td>' + countField(i, 'workers', plan.workers[i], 2376) + '</td></tr>').join('');
    return panel('Dochód kopalni i zwrot badań',
      table(['Surowiec', 'Poziom 1', 'Poziom 2', 'Poziom 3', 'Robotnicy w kopalniach'], rows, 'Konfiguracja kopalni', 'mine-inputs') +
      (research.length ? '<div class="filters"><label>Badanie dochodu<select id="mine-research">' +
        optionList([['', 'Bez badania'], ...research.map(id => [id, label(race, id)])], plan.research) +
        '</select></label><label>Odstęp między premiami badania (s)<input id="mine-interval" type="number" min="1" max="60" step="1" value="' +
        plan.interval + '"></label></div><p class="note">Odstęp premii badania to założenie modelu. Domyślna wartość to 5 s i można ją zmienić.</p>' : '') +
      '<div id="mine-result" aria-live="polite">' + mineResult(race) + '</div>' +
      '<p class="note">Stawki bazowe kopalni to 30, 60 i 120 jednostek na minutę. Standardowy robotnik dodaje 12 na minutę, maksymalnie ośmiu na kopalnię.</p>',
      'Początkowo kalkulator zakłada po jednej kopalni pierwszego poziomu dla każdego surowca.');
  }

  function mineResult(race) {
    const { counts, workers, research, interval } = minePlan(race);
    const rank = battle.incomeRanks[research] ?? 0;
    const required = rank ? battle.incomeRanks['PIB' + (Number(research.at(-1)) - 1)] ?? 0 : 0;
    const cost = race.groups.research[research]?.cost;
    const payback = [];
    const rows = resources.map((name, i) => {
      const base = battle.mineIncome(counts[i], workers[i], required * 60 / interval);
      if (!cost) return '<tr><th scope="row">' + escape(name) + '</th><td>' + fmt(base) + '</td></tr>';
      const total = battle.mineIncome(counts[i], workers[i], rank * 60 / interval);
      const gain = total - base;
      const seconds = cost[i] <= 0 ? 0 : gain > 0 ? Math.ceil(cost[i] * 60 / gain) : Infinity;
      payback.push(seconds);
      return '<tr><th scope="row">' + escape(name) + '</th><td>' + fmt(base) + '</td><td>' + fmt(total) +
        '</td><td>' + fmt(gain) + '</td><td>' + (Number.isFinite(seconds) ? fmt(seconds) + ' s' : 'Brak zwrotu') + '</td></tr>';
    }).join('');
    const overflow = workers.some((count, i) => count > counts[i].reduce((sum, mines) => sum + mines, 0) * 8);
    const headers = cost ? ['Surowiec', 'Przed badaniem / min', 'Po badaniu / min', 'Przyrost / min', 'Czas zwrotu'] : ['Surowiec', 'Dochód / min'];
    const overall = Math.max(...payback);
    return table(headers, rows, 'Dochód na minutę') +
      (cost ? mechanicMetrics({ 'Pełny zwrot': Number.isFinite(overall) ? fmt(overall) + ' s' : 'Brak zwrotu' }) : '') +
      (cost ? '<p class="note">Zwrot dotyczy kosztu wybranego badania, przy założeniu ukończenia poprzedniego poziomu. Czas liczony od zakończenia badania.</p>' : '') +
      (overflow ? '<p class="note">Część robotników przekracza pojemność kopalni i nie jest wliczana.</p>' : '');
  }

  function economyStageNote(allStages) {
    return allStages ? 'Suma trzech etapów. Ilości armii oznaczają jednostki szkolone na każdym etapie. ' +
      'Budynki przypisane do kilku etapów liczą się jako osobne zakupy.' :
      'Ilości początkowe to przykładowy plan dla tej rasy. Koszt jednostek morfowanych uwzględnia wcześniejsze formy.';
  }

  function renderEconomyStage(race, plan) {
    const allStages = plan.stage === stageNames.length;
    $('economy-reset').hidden = allStages;
    $('economy-stage-note').textContent = economyStageNote(allStages);
    $('economy-plan-summary').innerHTML = economySummary(plan);
    $('economy-editor').innerHTML = allStages ? '' : economyEditor(race, plan.stages[plan.stage]);
  }

  function updateEconomyItem(plan, i) {
    $('economy-item-cost-' + i).innerHTML = plannedCostLabel(plan.stages[plan.stage][i]);
    $('economy-plan-summary').innerHTML = economySummary(plan);
  }

  function comparisonMetrics() {
    if (current.code === 'towers') return towerMetrics;
    return current.code === 'builders' ? [buildMetric, ...unitMetrics] : unitMetrics;
  }

  function comparisonView() {
    const type = current.code || 'units';
    const temple = type === 'temple';
    const races = comparisonData.roster.map(race => [race.id, race.name]);
    const metrics = comparisonMetrics();
    const tierOptions = comparisonData.tierNames.map((name, i) => [i + 1, 'Tier ' + name]);
    const options = (pairs, value) => pairs.map(([key, text]) =>
      '<option value="' + escape(key) + '"' + selected(key, value) + '>' + escape(text) + '</option>').join('');
    const tabs = [['builders', 'hammer', 'Budowniczowie'], ['units', 'units', 'Jednostki według tieru'],
      ['temple', 'faith', 'Jednostki ze świątyń'], ['towers', 'buildings', 'Wieże i umocnienia']];
    const note = temple ? 'Jednostki dostępne po przejęciu odpowiedniej świątyni.' :
      type === 'towers' ? 'Porównanie bazowych statystyk wież i budynków obronnych, przed obsadzeniem garnizonu.' :
        'Tier oznacza najwcześniejszy poziom siedziby na ścieżce rozwoju danej rasy. Dostęp specjalny obejmuje między innymi jednostki odblokowywane w kampanii.';
    return '<nav class="tabs comparison-tabs" aria-label="Rodzaj porównania">' + tabs.map(([id, icon, name]) =>
      '<a href="' + refHref('compare', id) + '"' + active(type === id) + '>' + raceUI.icon(icon) + name + '</a>').join('') + '</nav>' +
      '<p class="note comparison-note">' + note + '</p>' +
      '<div class="filters"><label>Szukaj<input type="search" id="compare-query" value="' + escape(comparison.query) + '"></label>' +
      (temple ? '' : '<label>Rasa<select id="compare-race">' +
      options([['', 'Wszystkie rasy'], ...races], comparison.race) + '</select></label>' +
      '<label>Tier<select id="compare-tier">' +
      options([['', 'Wszystkie tiery'], ...tierOptions, ['special', 'Dostęp specjalny']], comparison.tier) + '</select></label>') +
      '<label>Porównaj według<select id="compare-metric">' +
      options(metrics.map(metric => [metric.field, metric.field]), comparison.metric || metrics[0].field) + '</select></label>' +
      '<label>Kolejność<select id="compare-order">' +
      options([['best', 'Najlepszy wynik'], ['worst', 'Najsłabszy wynik']], comparison.order) + '</select></label></div>' +
      (type === 'towers' ? towerGarrison() : '') + '<div id="comparison-results"></div>';
  }

  let garrisonTower = '';
  const garrisonSlots = Array(4).fill('');
  const garrisonIcons = { infantry: 'weapons', elite: 'shield', ranged: 'bow', caster: 'magic' };

  function garrisonTowerArt() {
    const [raceId, code] = garrisonTower.split('/');
    return entryArt(data.races.find(race => race.id === raceId), code, { large: true });
  }

  function towerGarrison() {
    const towers = comparisonData.towerRows().filter(row => row.stats['Można obsadzić'] === 'Tak');
    const key = row => row.race.id + '/' + row.code;
    if (!towers.some(row => key(row) === garrisonTower)) garrisonTower = key(towers[0]);
    const occupants = [['', 'Puste miejsce'], ...Object.entries(battle.garrisonTypes).map(([id, type]) => [id, type.name])];
    const tower = '<div class="garrison-tower"><div id="garrison-art" class="garrison-art">' + garrisonTowerArt() +
      '</div><label>Wieża<select id="garrison-tower">' +
      optionList(towers.map(row => [key(row), row.row.name + ' · ' + row.race.name]), garrisonTower) + '</select></label></div>';
    const slots = '<div class="garrison-slots">' + garrisonSlots.map((id, i) =>
      '<label class="garrison-slot" data-occupied="' + Boolean(id) + '"><span class="garrison-badge" aria-hidden="true">' +
      raceUI.icon(garrisonIcons[id] ?? 'units') + '</span><span>Miejsce w garnizonie</span><span class="garrison-slot-number">' +
      (i + 1) + '</span><select data-garrison-slot="' + i + '" aria-label="' + (i + 1) + ' · Miejsce w garnizonie">' +
      optionList(occupants, id) + '</select></label>').join('') + '</div>';
    return panel('Garnizon wieży', '<div class="garrison-controls">' + tower + slots +
      '</div><div id="garrison-result" aria-live="polite">' + garrisonResult() + '</div>');
  }

  function garrisonResult() {
    const [, code] = garrisonTower.split('/');
    const stats = data.entries[code].stats;
    const bonus = battle.garrisonBonus(garrisonSlots);
    const statsSummary = [['Obrażenia', stats.Obrażenia, bonus.damage], ['Zasięg pocisku', stats['Zasięg pocisku'], bonus.range],
      ['Walka', stats.Walka, bonus.combat], ['Szybkość', stats.Szybkość, bonus.speed]].map(([label, base, gain]) =>
      '<div><dt>' + escape(label) + '</dt><dd>' +
      (Number.isFinite(base) ? '<span>' + fmt(base) + ' →</span> <strong>' + fmt(base + gain) + '</strong> ' : '') +
      '<span class="garrison-delta" data-active="' + Boolean(gain) + '">+' + fmt(gain) + '</span></dd></div>').join('');
    return '<div class="garrison-summary"><div class="garrison-caption"><span>Pusta wieża · Wieża z garnizonem · Premia garnizonu</span>' +
      '<strong>' + fmt(garrisonSlots.filter(Boolean).length) + ' / 4 · Obsada</strong></div>' +
      '<dl class="garrison-metrics">' + statsSummary + '</dl></div>' +
      '<p class="note">Strzelec lub mag może zmienić typ pocisku wieży. Premie liczone są według typu obsady z instrukcji gry.</p>';
  }

  function comparisonResults() {
    const builders = current.code === 'builders';
    const tower = current.code === 'towers';
    const temple = current.code === 'temple';
    const metrics = comparisonMetrics();
    const metric = metrics.find(item => item.field === comparison.metric) ?? metrics[0];
    const query = normalized(comparison.query).trim();
    const pool = tower ? comparisonData.towerRows() : temple ? Object.entries(templeUnits).flatMap(([source, codes]) => codes.map(code =>
      ({ race: mapRace, code, row: mapRace.groups.units[code], source, stats: data.entries[code].stats }))) : comparisonData.unitRows();
    const matches = pool.filter(({ race, code, row, tier, stats, source }) =>
      (!builders || stats.Budowanie > 0) && (!comparison.race || race.id === comparison.race) &&
      (!comparison.tier || comparison.tier === String(tier ?? 'special')) &&
      (!query || searchable([row.name, row.english, race.name, code, source && label(race, source)]).includes(query)));
    matches.sort((a, b) => {
      const left = a.stats[metric.field];
      const right = b.stats[metric.field];
      if (!Number.isFinite(left)) return Number.isFinite(right) ? 1 : compareNames(a.row.name, b.row.name);
      if (!Number.isFinite(right)) return -1;
      const direction = (metric.lower ? 1 : -1) * (comparison.order === 'best' ? 1 : -1);
      return (left - right) * direction || compareNames(a.row.name, b.row.name);
    });
    const values = matches.map(item => item.stats[metric.field]).filter(Number.isFinite);
    const max = Math.max(0, ...values);
    const min = Math.min(...values);
    const best = metric.lower ? min : max;
    const rows = matches.map(({ race, code, row, tier, stats, source }) => {
      const cells = metrics.map(item => {
        const value = stats[item.field];
        const shown = item === metric && Number.isFinite(value);
        const leading = shown && value === best && max !== min;
        return '<td class="numeric' + (item === metric ? ' comparison-active' : '') + '">' + fmt(value) +
          (leading ? '<span class="visually-hidden"> · najlepszy wynik</span>' : '') +
          (shown && max ? '<span aria-hidden="true" class="comparison-bar' +
            (leading ? ' best' : '') + '"><span style="width:' + value / max * 100 + '%"></span></span>' : '') + '</td>';
      }).join('');
      const location = temple ? '<td>' + linkEntry(race, source) + '</td>' :
        '<td><a href="' + raceHref(race) + '">' + escape(race.name) + '</a></td><td>' +
        (tier ? '<span class="tier-label">' + comparisonData.tierNames[tier - 1] + '</span>' : 'Specjalny') + '</td>';
      const defense = tower ? '<td>' + escape(damageTypeName(stats['Typ obrażeń'])) + '</td><td>' + escape(stats['Można obsadzić']) + '</td><td>' +
        (data.entries[code].armor?.map((value, i) => '<span title="' + escape(damageTypeName(data.armor[i])) + '" aria-label="' +
          escape(damageTypeName(data.armor[i]) + ' ' + fmt(value)) + '">' + fmt(value) + '</span>').join(' / ') ?? '—') + '</td>' : '';
      return '<tr><th scope="row"><div class="comparison-unit">' + entryArt(race, code) + '<div>' + linkEntry(race, code) +
        '<small>' + escape(row.kind) + '</small></div></div></th>' + location + defense +
        cells + '<td>' + iconCosts(row.cost) + '</td></tr>';
    }).join('');
    const direction = metric.lower ? 'Krótszy czas jest korzystniejszy.' : 'Wyższa wartość jest korzystniejsza.';
    const headers = [tower ? 'Budynek' : 'Jednostka', ...(temple ? ['Świątynia'] : ['Rasa', 'Tier']),
      ...(tower ? ['Typ obrażeń', 'Można obsadzić', 'Pancerz'] : []), ...metrics.map(item => item.title), 'Koszt'];
    $('comparison-results').innerHTML = '<p class="result-count" role="status">Liczba wyników · ' + fmt(matches.length) + '</p>' +
      (rows ? panel(metric.field, table(headers, rows, tower ? 'Porównanie wież' : 'Porównanie jednostek', 'comparison-table'),
        'Paski wskazują wartość względem maksimum w bieżącym zestawieniu. Najlepszy wynik ma zielony pasek. ' + direction) :
        '<p class="empty">Brak wyników pasujących do filtrów.</p>');
  }

  const combatState = { race: '', attacker: 'AHIX', defender: 'AHDX', mode: 'melee', attackerSkill: null, defenderSkill: null };

  function combat() {
    const categories = data.races;
    const selectedRace = categories.find(race => race.id === combatState.race);
    const isHero = code => Object.hasOwn(mapRace.groups.heroes ?? {}, code);
    const units = Object.entries(data.entries).filter(([code, entry]) => entry.unit && !isHero(code) && entry.stats.Obrażenia > 0 &&
      (!selectedRace || Object.hasOwn(selectedRace.groups.units, code))).sort((a, b) => compareNames(a[1].name, b[1].name));
    const defenders = Object.entries(data.entries).filter(([code, entry]) => entry.armor && !isHero(code))
      .sort((a, b) => compareNames(a[1].name, b[1].name));
    const options = (entries, defaultCode) => entries.map(([code, entry]) =>
      '<option value="' + code + '"' + selected(code, defaultCode) + '>' + escape(entry.name) + ' · ' + code + '</option>').join('');
    if (!units.some(([code]) => combatState.attacker === code)) combatState.attacker = units[0][0];
    const { attacker, defender } = combatState;
    return '<div class="filters"><label>Atakujący<select id="attacker">' + options(units, attacker) +
      '</select></label><label>Cel<select id="defender">' + options(defenders, defender) +
      '</select></label><label>Pula atakujących<select id="attacking-race"><option value="">Wszystkie jednostki</option>' +
      categories.map(row => '<option value="' + row.id + '"' + selected(row.id, combatState.race) + '>' + escape(row.name) + '</option>').join('') +
      '</select></label></div>' + panel('Wynik starcia', '<div id="combat-result" aria-live="polite"></div>',
        'Wybór rasy uwzględnia poziom i badania zapisane w profilu atakującego. Cel używa bazowego pancerza.') +
      combatOdds();
  }

  function combatAttackerStats() {
    const { race: raceId, attacker } = combatState;
    const race = data.races.find(item => item.id === raceId);
    const base = data.entries[attacker].stats;
    return race?.groups.units[attacker] ?
      unitPreview(race, attacker, base, race.hq ? unitSelection(race, attacker) : null).values : base;
  }

  function combatResult() {
    const { attacker, defender: target } = combatState;
    const stats = combatAttackerStats();
    const defender = data.entries[target];
    const type = stats['Typ obrażeń'];
    const index = data.armor.indexOf(type);
    const armor = defender.armor[index];
    const ignoresArmor = battle.ignoresArmor(attacker);
    const multiplier = ignoresArmor ? 100 : upgradesModel.armorMultiplier(armor);
    const damage = stats['Obrażenia'];
    const selectedRace = data.races.find(race => race.id === combatState.race);
    const upgrades = selectedRace?.hq ? unitSelection(selectedRace, attacker) : null;
    const ranged = attackDetails(selectedRace ?? mapRace, attacker, data.entries[attacker], stats, upgrades).ranged;
    const melee = meleeThresholds.get(stats.Walka - defender.stats?.Walka);
    const chance = ranged ? missileChance(stats.Walka) : melee?.at(-1);
    const eligible = battle.targetEligibility(attacker, target);
    const [bonus, bonusLabel] = battle.matchupBonus(attacker, target);
    const supported = eligible === true;
    const { inflicts } = battle.conditions(attacker, upgrades);
    const { immunity } = battle.conditions(target);
    const assassination = stats['Szansa natychmiastowego zabójstwa'];
    const effects = [
      ...(bonusLabel ? [escape(bonusLabel)] : []),
      ...inflicts.map(id => statusLabel(id) + (immunity.includes(id) ? ' · Cel jest odporny.' : '')),
      ...[...battle.specialAttack(attacker), ...battle.specialEffects(attacker)].map(escape),
      ...(Number.isFinite(assassination) ? ['Szansa natychmiastowego zabójstwa · ' + fmt(assassination) + '%'] : [])
    ];
    if (ranged && target === 'AOIX') effects.push(escape(upgradesModel.explanations.PNOP));
    if (ranged && battle.missileResistance(target)) effects.push(escape(battle.missileResistance(target)));
    const shownName = selectedRace?.groups.units[attacker]?.name ?? data.entries[attacker].name;
    $('combat-result').innerHTML = mechanicMetrics({
      'Czy może zaatakować?': eligible == null ? 'Brak potwierdzenia' : eligible ? 'Tak' : 'Nie',
      'Szansa trafienia': supported && chance != null ? fmt(chance) + '%' : '—',
      'Obrażenia przed pancerzem': supported ? fmt(damage * bonus) : '—',
      'Obrażenia po pancerzu': !supported || multiplier == null ? '—' : fmt(damage * bonus * multiplier / 100),
      'Mnożnik pancerza celu': ignoresArmor ? 'Pominięty' : multiplier == null ? '—' : multiplier + '%'
    }) + (supported ? '<p class="note">' + (ranged ? 'Dla pocisków użyto tabeli celności bohatera jako punktu odniesienia.' :
      'Obrażenia dotyczą zwykłego trafienia. Szansa trafienia sumuje wyniki inne niż chybienie z tabeli walki wręcz.') + '</p>' : '') +
      (eligible !== false && effects.length ? '<h4>Efekty i wyjątki</h4><ul>' + effects.map(effect => '<li>' + effect + '</li>').join('') + '</ul>' : '') +
      (selectedRace ? '<p class="mechanic-source"><a href="' + raceHref(selectedRace, 'units', attacker) +
      '">Poziom i badania atakującego</a> · ' + escape(selectedRace.name) + '</p>' : '') + pairs({ Atakujący: shownName, Cel: defender.name, 'Typ obrażeń': type, 'Pancerz celu': armor }) +
      '<details><summary>Pancerz celu według typu obrażeń</summary>' + armorTable(defender) + '</details>';
  }

  function combatOdds() {
    return panel('Szanse trafień według Walki', '<div class="filters mechanic-controls">' +
      '<label>Rodzaj ataku<select id="odds-mode"><option value="melee"' + selected('melee', combatState.mode) +
      '>Walka wręcz</option><option value="ranged"' + selected('ranged', combatState.mode) +
      '>Pociski (tabela bohatera)</option></select></label><label>Walka atakującego' +
      '<input id="odds-attacker" type="number" min="0" max="9999" step="1"></label>' +
      '<label id="odds-defender-label">Walka obrońcy<input id="odds-defender" type="number" min="0" max="9999" step="1"></label></div>' +
      '<div id="odds-result" aria-live="polite"></div>',
      'Wartości początkowe pochodzą z wybranych rekordów. Zmień je, aby sprawdzić inny pojedynek.');
  }

  function combatOddsResult(sync = false) {
    const { defender, attackerSkill, defenderSkill, mode } = combatState;
    const attackValue = attackerSkill ?? combatAttackerStats().Walka;
    const defenseValue = defenderSkill ?? data.entries[defender].stats.Walka;
    if (sync) {
      $('odds-attacker').value = attackValue ?? '';
      $('odds-defender').value = defenseValue ?? '';
    }
    const ranged = mode === 'ranged';
    $('odds-defender-label').hidden = ranged;
    const chance = missileChance(attackValue);
    $('odds-result').innerHTML = ranged ?
      mechanicMetrics({ 'Szansa trafienia pociskiem': chance == null ? 'Brak wartości w tabeli' : fmt(chance) + '%' }) +
        '<p class="mechanic-source"><a href="' + refHref('Appendix', 'Missile_Combat') + '">Tabela walki pociskami</a></p>' :
      (Number.isFinite(attackValue) && Number.isFinite(defenseValue) ? meleeResult(attackValue, defenseValue) :
        '<p>Wpisz Walkę atakującego i obrońcy, aby obliczyć szanse.</p>') +
        '<p class="mechanic-source"><a href="' + refHref('Appendix', 'Melee_Combat') + '">Tabela walki wręcz</a></p>';
  }

  function referenceTable(grid, title) {
    return '<div class="table-wrap" role="region" aria-label="' + escape(title) + '" tabindex="0"><table><tbody>' +
      grid.map(row => '<tr>' + row.map(cell => {
        const tag = cell.header ? 'th' : 'td';
        return '<' + tag + ' colspan="' + cell.span + '" rowspan="' + cell.rowspan + '">' + escape(cell.text) + '</' + tag + '>';
      }).join('') + '</tr>').join('') + '</tbody></table></div>';
  }

  function mechanicMetrics(fields) {
    return '<div class="mechanic-metrics">' + Object.entries(fields).map(([name, value]) =>
      '<div><span>' + escape(name) + '</span><strong>' + escape(value) + '</strong></div>').join('') + '</div>';
  }

  function mechanicsVisual(key, className = '', eager = false) {
    if (key === 'rules') { key = 'skills'; className += ' rules-emblem'; }
    const path = key.startsWith('art:') ? window.WBC2_ASSETS.art[key.slice(4)] : 'assets/mechanics/' + key + '.webp';
    return '<img class="mechanics-visual ' + className + '" src="' + path +
      '" alt="" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
  }

  function mechanicCard(href, art, title, description) {
    return '<a class="mechanics-card" href="' + href + '"><div class="mechanics-card-media">' +
      mechanicsVisual(art) + '</div><div class="mechanics-card-text"><strong>' + escape(title) +
      '</strong><p>' + escape(description) + '</p></div></a>';
  }

  function mechanicsOverview(group) {
    const section = referenceSections[group];
    if (group === 'rules') return rulesOverview();
    if (section) return '<div class="mechanics-grid">' + Object.entries(section.topics).map(([topic, description]) =>
      mechanicCard(refHref(topic), topicArt[topic], referenceNames[topic], description)).join('') +
      (group === 'war' ? mechanicCard(refHref('compare', 'towers'), 'art:BWTC', 'Porównanie wież',
        'Porównaj zasięg, obrażenia, wytrzymałość i koszty budowli obronnych.') : '') + '</div>' +
      (group === 'war' ? panel('Jednostki ze świątyń', '<div class="race-tile-grid">' + Object.values(templeUnits).flat()
        .map(code => entryTile(mapRace, 'units', code, mapRace.groups.units[code])).join('') + '</div><p><a class="button" href="' +
        refHref('compare', 'temple') + '">Porównaj jednostki ze świątyń</a></p>') : '');
    return '<div class="mechanics-hub">' + Object.entries(referenceSections).map(([id, item]) =>
      '<section class="mechanics-category mechanics-category-' + id + '"><a class="mechanics-category-cover" href="' +
      refHref(id) + '">' + mechanicsVisual(item.art) + '<div><h3>' + escape(item.name) + '</h3><p>' +
      escape(item.summary) + '</p></div></a><ul>' + keys(item.topics).map(topic => '<li><a href="' + refHref(topic) +
        '">' + mechanicsVisual(topicArt[topic], 'mechanics-tab-art') + '<span>' + escape(referenceNames[topic]) +
        '</span></a></li>').join('') + '</ul></section>').join('') + '</div>';
  }

  const professions = {
    warrior: { name: 'Wojownik', icon: 'weapons' },
    rogue: { name: 'Łotrzyk', icon: 'bow' },
    wizard: { name: 'Czarodziej', icon: 'magic' },
    priest: { name: 'Kapłan', icon: 'faith' }
  };
  const playableRaces = data.races.filter(race => race.hq);
  const presetTalents = new Map();
  const heroAttributes = ['Siła', 'Zręczność', 'Inteligencja', 'Charyzma'];
  const spellSchoolHref = id => refHref('Spells', id + '_Spells');
  const schoolTerms = {
    Healing: /uzdrawiaj/, Necromancy: /nekromancji/, Pyromancy: /piromancji/, Nature: /natury/,
    Alchemy: /alchemic/, Summoning: /przyzywania/, Illusion: /iluzji/,
    Rune: /runicznego|runów/, Ice: /lodu/, Chaos: /chaosu/
  };
  const unlockSchools = talent => {
    const unlock = talent.description.toLocaleLowerCase('pl').split('pierwszego zaklęcia ')[1]?.split(',')[0];
    return unlock ? heroCatalog.schools.filter(school => schoolTerms[school.id]?.test(unlock)) : [];
  };

  function optionList(items, value) {
    return items.map(([id, name]) => '<option value="' + escape(id) + '"' + selected(id, value) + '>' +
      escape(name) + '</option>').join('');
  }

  function talentCards(talents) {
    return '<div class="hero-talent-grid">' + talents.map(talent => {
      const unlocked = unlockSchools(talent);
      const spellLinks = unlocked.map(school => '<a href="' + refHref('Spells', school.spells[0].id) + '">' +
        escape(school.spells[0].name) + '</a>').join(' · ');
      return '<article><div>' + talentArt(talent, unlocked) +
        '<h4>' + escape(talent.name) + '</h4><span class="mechanics-pill">' + fmt(talent.cost) +
        ' pkt zd.</span></div><p>' + escape(talent.description) + '</p>' +
        (spellLinks ? '<p class="mechanic-source">' + spellLinks + '</p>' : '') + '</article>';
    }).join('') + '</div>';
  }

  function talentArt(talent, unlocked) {
    if (unlocked.length) return schoolMark(unlocked[0], 'mechanics-talent-art');
    const art = /koszt|cena|handel|zasob/i.test(talent.description) ? 'treasure' :
      /obraże|zbroi|ataku|trafieni/i.test(talent.description) ? 'art:AHDX' : 'talent';
    return mechanicsVisual(art, 'mechanics-talent-art');
  }

  function classProfile(heroClass) {
    const profession = professions[heroClass.profession];
    const races = playableRaces.filter(race => heroClass.races.includes(race.id));
    const deltas = Object.fromEntries(heroAttributes.map((name, i) => [name,
      (heroClass.stats[i] > 0 ? '+' : '') + fmt(heroClass.stats[i])]));
    const schools = heroCatalog.schools.filter(school => Object.hasOwn(heroClass.casting, school.id));
    const magic = schools.length ? '<ul class="mechanics-pill-list">' + schools.map(school =>
      '<li><a class="mechanics-pill" href="' + spellSchoolHref(school.id) + '">' +
      schoolMark(school, 'mechanics-pill-art') + escape(school.name) +
      ' <strong>' + heroClass.casting[school.id] + '</strong></a></li>').join('') + '</ul>' :
      '<p class="note">Dostęp do dodatkowych szkół może wynikać ze zdolności specjalności lub rasy.</p>';
    return '<section class="record class-profile" id="record" tabindex="-1"><div class="mechanics-profile-layout">' +
      '<div class="mechanics-portrait">' + mechanicsVisual(heroClass.id, '', true) + '</div><div><div class="record-head"><div><p>' +
      raceUI.icon(profession.icon) + ' ' + profession.name + '</p><h3>' + escape(heroClass.name) + '</h3><p>' +
      escape(heroClass.description) + '</p></div><a class="button" href="' + refHref('classes') +
      '">Wszystkie specjalności</a></div>' + mechanicMetrics(deltas) + '<h4>Dostępne rasy</h4>' +
      '<ul class="mechanics-pill-list">' + races.map(race => '<li><a class="mechanics-pill" href="' +
        refHref('preset', [race.id, heroClass.profession, heroClass.id].join('/')) + '">' +
        mechanicsVisual('race-' + race.id.toLowerCase(), 'mechanics-pill-art') + escape(race.name) + '</a></li>').join('') +
      '</ul></div></div></section>' + panel('Początkowe szkoły magii', magic +
        '<p class="mechanic-source"><a href="' + refHref('Spells') + '">Otwórz księgę zaklęć</a></p>',
        'Liczba przy szkole oznacza początkową wartość rzucania jej zaklęć po wyborze specjalności.') +
      panel('Zdolności specjalności', talentCards(heroClass.talents), 'Koszt zakupu podano w punktach zdolności.') +
      panel('Zdolności rasowe', races.map(race => '<details class="index-entry"' +
        (race.id === classFilters.race ? ' open' : '') + '><summary>' +
        mechanicsVisual('race-' + race.id.toLowerCase(), 'mechanics-pill-art') + ' ' + escape(race.name) + '</summary>' +
        talentCards(heroCatalog.raceTalents[race.id]) + '</details>').join(''),
      'Bohater może kupować zdolności własnej rasy i wybranej specjalności.') +
      '<p class="mechanic-source"><a href="' + refHref('Hero') + '">Cechy, podstawowe umiejętności i pełny indeks zdolności</a></p>';
  }

  function classResults() {
    view.querySelectorAll('[data-profession]').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.profession === classFilters.profession));
    const matches = heroCatalog.classes.filter(item => (!classFilters.race || item.races.includes(classFilters.race)) &&
      (!classFilters.profession || item.profession === classFilters.profession));
    const sections = Object.entries(professions).map(([id, profession]) => {
      const entries = matches.filter(item => item.profession === id);
      return entries.length ? panel(profession.name, '<div class="mechanics-grid mechanics-class-grid">' +
        entries.map(item => mechanicCard(refHref('classes', item.id), item.id, item.name,
          item.description)).join('') + '</div>') : '';
    }).join('');
    $('class-results').innerHTML = '<p class="result-count" role="status">Liczba specjalności: ' + matches.length + '</p>' +
      (sections || '<p class="empty">Ta rasa nie ma specjalności w wybranej profesji.</p>');
  }

  function classesView(code) {
    const heroClass = heroCatalog.classes.find(item => item.id === code);
    if (heroClass) return classProfile(heroClass);
    return panel('Rozwój bohatera', '<p class="mechanic-source"><a href="' + refHref('preset') +
      '">Otwórz konfigurator rasa → profesja → specjalność</a></p>' +
      '<div class="mechanics-professions" role="group" aria-label="Filtr profesji">' +
      Object.entries(professions).map(([id, item]) => '<button class="button" type="button" data-profession="' + id +
        '" aria-pressed="' + (classFilters.profession === id) + '">' + mechanicsVisual(id) + '<span>' +
        escape(item.name) + '</span></button>').join('') + '</div>' + mechanicMetrics({
      'Poziom 2': 'Wybór profesji', 'Poziom 3': 'Wybór specjalności', 'Od poziomu 4': 'Punkty zdolności'
    }), 'Wybierz rasę, aby sprawdzić dostępne ścieżki rozwoju.') +
      '<div class="filters mechanic-controls"><label>Rasa<select id="class-race"><option value="">Wszystkie rasy</option>' +
      optionList(playableRaces.map(race => [race.id, race.name]), classFilters.race) +
      '</select></label><label>Profesja<select id="class-profession"><option value="">Wszystkie profesje</option>' +
      optionList(Object.entries(professions).map(([id, item]) => [id, item.name]), classFilters.profession) +
      '</select></label></div><div id="class-results"></div>';
  }

  function presetContext() {
    const race = playableRaces.find(item => item.id === current.code);
    const forRace = race ? heroCatalog.classes.filter(item => item.races.includes(race.id)) : [];
    const professionsForRace = Object.entries(professions).filter(([id]) => forRace.some(item => item.profession === id));
    const profession = professionsForRace.find(([id]) => id === current.profession)?.[0];
    const forProfession = profession ? forRace.filter(item => item.profession === profession) : [];
    const heroClass = forProfession.find(item => item.id === current.speciality);
    const key = heroClass ? race.id + '/' + heroClass.id : '';
    const chosen = key ? presetTalents.get(key) ?? new Set() : new Set();
    return { race, professionsForRace, profession, forProfession, heroClass, key, chosen };
  }

  function presetSelect(id, label, placeholder, options, value, disabled = false) {
    return '<label>' + label + '<select id="' + id + '"' + (disabled ? ' disabled' : '') + '><option value="">' +
      placeholder + '</option>' + optionList(options, value) + '</select></label>';
  }

  function heroPreset() {
    const preset = presetContext();
    return '<div class="panel preset-controls"><div class="filters mechanic-controls">' +
      presetSelect('preset-race', 'Rasa', 'Wybierz rasę', playableRaces.map(race => [race.id, race.name]), preset.race?.id) +
      presetSelect('preset-profession', 'Profesja', 'Wybierz profesję',
        preset.professionsForRace.map(([id, item]) => [id, item.name]), preset.profession, !preset.race) +
      presetSelect('preset-speciality', 'Specjalność', 'Wybierz specjalność',
        preset.forProfession.map(item => [item.id, item.name]), preset.heroClass?.id, !preset.profession) + '</div></div>' +
      (preset.heroClass ? presetProfile(preset) : '<div class="preset-choices mechanics-grid">' +
        (!preset.race ? playableRaces.map(race => mechanicCard(refHref('preset', race.id), 'race-' + race.id.toLowerCase(), race.name,
          fmt(heroCatalog.classes.filter(item => item.races.includes(race.id)).length) + ' dostępnych specjalności')).join('') :
          !preset.profession ? preset.professionsForRace.map(([id, item]) => mechanicCard(
            refHref('preset', preset.race.id + '/' + id), id, item.name,
            fmt(heroCatalog.classes.filter(hero => hero.profession === id && hero.races.includes(preset.race.id)).length) +
            ' dostępnych specjalności')).join('') : preset.forProfession.map(item =>
              mechanicCard(refHref('preset', preset.race.id + '/' + preset.profession + '/' + item.id),
                item.id, item.name, item.description)).join('')) + '</div>');
  }

  function presetAbilities(preset) {
    return [
      [preset.race.name, heroCatalog.raceTalents[preset.race.id]],
      [preset.heroClass.name, preset.heroClass.talents]
    ];
  }

  function presetTalentOptions(talents, group, chosen) {
    return '<div class="hero-talent-grid">' + talents.map((talent, index) => {
      const key = group + '-' + index;
      return '<label class="preset-talent"><span class="preset-talent-title">' + talentArt(talent, unlockSchools(talent)) +
        '<strong>' + escape(talent.name) + '</strong><span class="mechanics-pill">' + fmt(talent.cost) +
        ' pkt zd.</span><input type="checkbox" data-preset-talent="' + key + '"' + (chosen.has(key) ? ' checked' : '') +
        ' aria-label="' + escape(talent.name) + '"></span><span class="preset-talent-description">' +
        escape(talent.description) + '</span></label>';
    }).join('') + '</div>';
  }

  function presetProfile(preset) {
    const { race, profession, heroClass } = preset;
    const deltas = Object.fromEntries(heroAttributes.map((name, i) => [name, signed(heroClass.stats[i])]));
    const racialBonuses = racialCombat(race.id);
    const skills = data.indexes.Hero.Umiejętności;
    return '<section class="record class-profile"><div class="mechanics-profile-layout"><div class="mechanics-portrait">' +
      mechanicsVisual(heroClass.id, '', true) + '</div><div><div class="record-head"><div><p>' + escape(race.name) +
      ' · ' + professions[profession].name + '</p><h3>' + escape(heroClass.name) + '</h3><p>' + escape(heroClass.description) +
      '</p></div></div><h4>Zmiana cech po wyborze specjalności</h4>' + mechanicMetrics(deltas) +
      (racialBonuses.length ? '<h4>Wpływ rasy bohatera na Walkę jednostek</h4>' + mechanicMetrics(Object.fromEntries(racialBonuses)) : '') +
      '</div></div></section>' + panel('Zdolności dostępne dla tego bohatera', presetAbilities(preset).map(([name, talents], i) =>
        '<section class="preset-talent-group"><h4>' + escape(i === 0 ? 'Zdolności rasowe · ' + name : 'Zdolności specjalności · ' + name) +
        '</h4>' + presetTalentOptions(talents, i, preset.chosen) + '</section>').join(''),
        'Zaznacz zdolności, aby zobaczyć ich łączny koszt, efekty i dodatkowe szkoły magii.') +
      '<div id="preset-result" aria-live="polite">' + presetResults(preset) + '</div>' +
      '<details class="panel economy-entries"><summary>Podstawowe umiejętności bohatera</summary>' +
      '<div class="hero-talent-grid">' + skills.map(skill => '<article><div>' +
        mechanicsVisual('skills', 'mechanics-talent-art') + '<h4>' + escape(skill.name) + '</h4></div><p>' +
        escape(skill.text) + '</p></article>').join('') + '</div></details>';
  }

  function presetResults(preset, previousSchools = new Map()) {
    const selectedTalents = presetAbilities(preset).flatMap(([, talents], group) =>
      talents.filter((_, index) => preset.chosen.has(group + '-' + index)));
    const budget = selectedTalents.reduce((total, talent) => total + talent.cost, 0);
    const innate = preset.heroClass.casting;
    const professionMagic = ['wizard', 'priest'].includes(preset.profession);
    const unlocked = new Map();
    for (const talent of selectedTalents) {
      for (const school of unlockSchools(talent)) {
        const names = unlocked.get(school.id) ?? [];
        unlocked.set(school.id, [...names, talent.name]);
      }
    }
    const hasCommon = professionMagic || Object.keys(innate).length > 0 || unlocked.size > 0;
    let firstSchool = true;
    const groups = heroCatalog.schools.map(school => {
      const base = Object.hasOwn(innate, school.id) || (school.id === 'Common' && hasCommon);
      const fromTalents = unlocked.get(school.id) ?? [];
      if (!base && !fromTalents.length) return '';
      const detail = Object.hasOwn(innate, school.id) ? 'Początkowe rzucanie: ' + fmt(innate[school.id]) :
        school.id === 'Common' ? (professionMagic ? 'Z profesji' : 'Dla rzucających czary') : 'Szkoła ze zdolności';
      const open = previousSchools.get(school.id) ?? (!base || (firstSchool && previousSchools.size === 0));
      firstSchool = false;
      return '<details class="index-entry preset-school" data-preset-school="' + school.id + '"' +
        (open ? ' open' : '') + '><summary>' + schoolMark(school, 'mechanics-tab-art') +
        '<strong>' + escape(school.name) + '</strong><small>' + escape(detail) + '</small></summary>' +
        (fromTalents.length ? '<p class="note">Wybrane zdolności: ' + escape(fromTalents.join(', ')) + '</p>' : '') +
        '<ul class="preset-spell-list">' + school.spells.map((spell, i) => '<li><a href="' + refHref('Spells', spell.id) + '">' +
          escape(spell.name) + '</a><small>' + (i === 0 || school.id === 'Common' ? 'Odblokowane' : spellTier(spell.level) + ' · do nauki') +
          ' · ' + fmt(spell.mana) + ' many</small></li>').join('') + '</ul></details>';
    }).join('');
    return panel('Wybrane zdolności', mechanicMetrics({
      'Koszt zdolności': fmt(budget) + ' pkt zd.', 'Zaznaczone zdolności': fmt(selectedTalents.length)
    }) + (selectedTalents.length ? '<ul>' + selectedTalents.map(talent => '<li><strong>' + escape(talent.name) +
      '</strong> · ' + escape(talent.description) + '</li>').join('') + '</ul>' : '')) +
      panel('Zaklęcia bohatera', groups || '<p class="note">Ten wybór nie daje początkowych czarów. Sprawdź dostępne zdolności.</p>',
        'Specjalność lub zdolność otwiera szkołę i daje jej pierwszy czar. Kolejne zaklęcia kupujesz za punkty zdolności według poziomu szkoły.');
  }

  const schoolMarks = {
    Common: 'research', Healing: 'school-healing', Necromancy: 'school-necromancy', Pyromancy: 'school-pyromancy',
    Nature: 'school-nature', Alchemy: 'school-alchemy', Summoning: 'development', Illusion: 'magic',
    Rune: 'stone', Ice: 'crystal', Chaos: 'weapons'
  };

  function schoolMark(school, className = '') {
    const mark = schoolMarks[school.id];
    return '<span class="school-mark school-' + school.id.toLowerCase() + ' ' + className + '" aria-hidden="true">' +
      (mark.startsWith('school-') ? mechanicsVisual(mark) : raceUI.icon(mark)) + '</span>';
  }
  const allSpells = heroCatalog.schools.flatMap(school => school.spells.map(spell => ({ ...spell, school })));
  const spellScope = code => heroCatalog.schools.find(school => school.id + '_Spells' === code);
  const spellTier = level => level == null ? 'Zwyczajne' : 'Poziom ' + level;
  const castRows = data.references.Spells.find(article => article.id === 'Casting_Table').blocks
    .find(([tag]) => tag === 'table')[1].slice(1);
  const castChance = new Map(castRows.map(([skill, chance]) => [Number.parseInt(skill.text, 10), chance.text]));
  const mageryRows = data.references.Spells.find(article => article.id === 'Magery_Table').blocks
    .find(([tag]) => tag === 'table')[1].slice(1);
  const mageryBonus = new Map(mageryRows.map(([skill, , , bonus]) => [Number(skill.text), Number(bonus.text)]));
  const signed = value => (value > 0 ? '+' : '') + fmt(value);

  function spellCastResult(spell) {
    const spellSkill = spellFilters.skill + mageryBonus.get(spellFilters.magery) + spell.modifier;
    return mechanicMetrics({
      'Po doliczeniu modyfikatorów': fmt(spellSkill),
      'Szansa rzucenia': castChance.get(Math.min(30, Math.max(1, spellSkill))),
      'Premia za Magię': signed(mageryBonus.get(spellFilters.magery))
    });
  }

  function spellRecord(spell) {
    const products = (battle.spellProducts[spell.id] ?? []).map(code => linkedCatalogEntry(code)).filter(Boolean);
    return '<section class="record class-profile" id="record" tabindex="-1"><div class="mechanics-profile-layout">' +
      '<div class="mechanics-portrait spell-portrait">' + schoolMark(spell.school) +
      '</div><div><div class="record-head"><div><p><a href="' + spellSchoolHref(spell.school.id) + '">' +
      escape(spell.school.name) + '</a></p><h3>' + escape(spell.name) + '</h3><p>' +
      escape(spell.description) + '</p></div><a class="button" href="' + spellSchoolHref(spell.school.id) +
      '">Wróć do szkoły</a></div>' + mechanicMetrics({
      'Poziom zaklęcia': spellTier(spell.level), 'Koszt many': fmt(spell.mana), 'Modyfikator rzucania': signed(spell.modifier)
    }) + (products.length ? '<p class="mechanic-source"><strong>Tworzone jednostki i obiekty</strong> · ' + products.join(', ') + '</p>' : '') +
      '</div></div></section>' + panel('Efekty według opanowania', '<div class="hero-talent-grid">' +
      spell.effects.map(([rank, description]) => '<article><h4>' +
        escape(rank) + '</h4><p>' + escape(description) + '</p></article>').join('') + '</div>') +
      panel('Szansa rzucenia', '<div class="filters mechanic-controls"><label>Rzucanie zaklęć w tej szkole' +
        '<input type="number" id="spell-skill" min="0" max="9999" step="1" value="' + spellFilters.skill +
        '"></label><label>Magia bohatera<input type="number" id="spell-magery" min="1" max="30" step="1" value="' +
        spellFilters.magery + '"></label></div><div id="spell-cast-result" aria-live="polite">' +
        spellCastResult(spell) + '</div><p class="mechanic-source"><a href="' + refHref('Spells', 'Casting_Table') +
        '">Tabela rzucania</a> · <a href="' + refHref('Spells', 'Magery_Table') + '">Tabela Magii</a></p>',
        'Wynik uwzględnia poziom szkoły, Magię i modyfikator czaru. Premie sytuacyjne, np. Klejnot Mądrości, mogą zmienić szansę.');
  }

  function spellResults(code) {
    const school = spellScope(code);
    const tokens = normalized(spellFilters.query).trim().split(/\s+/).filter(Boolean);
    const matches = allSpells.filter(spell => {
      if ((school && spell.school !== school) || (spellFilters.level && String(spell.level ?? 0) !== spellFilters.level)) return false;
      const text = searchable([spell.name, spell.alias, spell.description, ...spell.effects.flat()]);
      return tokens.every(token => text.includes(token));
    });
    const groups = heroCatalog.schools.map(item => {
      const spells = matches.filter(spell => spell.school === item);
      return spells.length ? panel(item.name, '<div class="spell-grid">' + spells.map(spell =>
        '<a class="mechanics-card spell-card" href="' + refHref('Spells', spell.id) + '">' +
        schoolMark(spell.school, 'spell-card-art') + '<div><strong>' + escape(spell.name) + '</strong><small>' +
        spellTier(spell.level) + ' · ' + fmt(spell.mana) + ' many</small><p>' +
        escape(spell.description) + '</p></div></a>').join('') + '</div>') : '';
    }).join('');
    $('spell-results').innerHTML = '<p class="result-count" role="status">Liczba zaklęć: ' + matches.length + '</p>' +
      (groups || '<p class="empty">Brak zaklęć pasujących do filtrów.</p>');
  }

  function spellBook(code) {
    const spell = allSpells.find(item => item.id === code);
    if (spell) return spellRecord(spell);
    if (['Casting_Table', 'Magery_Table', 'Spell_Information'].includes(code)) {
      return '<p class="mechanic-source"><a href="' + refHref('Spells') + '">Wróć do księgi zaklęć</a></p>' +
        (code === 'Spell_Information' ? '<p class="note">Przykład w podręczniku podaje inną szansę niż tabela. ' +
          'Kalkulator używa wartości tabeli, według której wynik 7 daje 48%.</p>' : '') +
        reference('Spells', code);
    }
    const activeSchool = spellScope(code);
    const eligible = activeSchool && heroCatalog.classes.filter(item => Object.hasOwn(item.casting, activeSchool.id));
    const schoolClasses = eligible?.length ? '<div class="spell-school-classes"><strong>Specjalności, które zaczynają z tą szkołą</strong>' +
      '<ul class="mechanics-pill-list">' + eligible.map(item => '<li><a class="mechanics-pill" href="' +
        refHref('classes', item.id) + '">' + escape(item.name) + '</a></li>').join('') + '</ul></div>' : '';
    return '<nav class="reference-index spell-schools" aria-label="Szkoły magii"><a href="' + refHref('Spells') + '"' +
      active(!activeSchool) + '>Wszystkie szkoły</a>' + heroCatalog.schools.map(school =>
        '<a href="' + spellSchoolHref(school.id) + '"' + active(activeSchool === school) + '>' +
        schoolMark(school, 'mechanics-tab-art') + escape(school.name) + '</a>').join('') + '</nav>' +
      '<div class="filters mechanic-controls"><label>Szukaj zaklęcia<input id="spell-query" type="search" ' +
      'placeholder="Nazwa lub efekt" value="' + escape(spellFilters.query) + '"></label>' +
      '<label>Poziom<select id="spell-level"><option value="">Wszystkie poziomy</option>' +
      optionList([['0', 'Zwyczajne'], ...[1, 2, 3, 4].map(level => [level, spellTier(level)])], spellFilters.level) +
      '</select></label></div>' + schoolClasses + '<p class="mechanic-source"><a href="' + refHref('Spells', 'Spell_Information') +
      '">Nauka i rzucanie zaklęć</a></p><div id="spell-results"></div>';
  }

  const heroSkills = {
    Magery: { name: 'Magia', labels: ['Maksymalna mana', 'Regeneracja 1 punktu many', 'Premia do rzucania zaklęć'] },
    Casting: { name: 'Zaklęcia', labels: ['Szansa udanego zaklęcia'] },
    Conversion: { name: 'Przejęcie', labels: ['Czas przejmowania'] },
    Training: { name: 'Trening', labels: ['Premia PD bohatera', 'Premia PZ', 'PD jednostek'] },
    Command: { name: 'Dowodzenie', labels: ['Premia do limitu armii', 'Liczebność świty', 'Czas działania Morale'] },
    Merchant: { name: 'Handel', labels: ['Koszt wymiany według tabeli'] },
    Morale: { name: 'Morale', labels: ['Walka w zasięgu', 'Szybkość w zasięgu', 'Walka poza zasięgiem', 'Szybkość poza zasięgiem'] }
  };
  const skillSettings = { type: 'Magery', value: 10 };

  function heroSkillResult() {
    const { type, value } = skillSettings;
    const [, grid] = data.references.Appendix.find(article => article.id === type).blocks.find(([tag]) => tag === 'table');
    const row = grid.find(([rank]) => Number.parseInt(rank?.text, 10) === value);
    const result = row && Object.fromEntries(heroSkills[type].labels.map((label, i) => [label, row[i + 1]?.text || '—']));
    return (result ? mechanicMetrics(result) : '<p class="empty">Brak wartości w tabeli dla tego poziomu umiejętności.</p>') +
      '<p class="mechanic-source"><a href="' + refHref('Appendix', type) + '">Otwórz pełną tabelę podręcznika</a></p>';
  }

  function heroTools() {
    return heroProgress() + panel('Efekty umiejętności bohatera', '<div class="filters mechanic-controls"><label>Umiejętność' +
      '<select id="hero-skill-type">' + Object.entries(heroSkills).map(([key, item]) =>
        '<option value="' + key + '"' + selected(key, skillSettings.type) + '>' + item.name + '</option>').join('') +
      '</select></label><label>Wartość umiejętności<input id="hero-skill-value" type="number" min="1" max="30" step="1" ' +
      'inputmode="numeric" value="' + skillSettings.value + '"></label></div><div id="hero-skill-result" aria-live="polite">' +
      heroSkillResult() + '</div>', 'Kalkulator używa wierszy tabel dla wartości 1–30. Reguły dla wyższych wartości są w pełnej tabeli.');
  }

  const ruleGroups = {
    battle: { name: 'Walka i pancerz', art: 'war', ids: ['Armor', 'Melee_Combat', 'Missile_Combat', 'Morale'] },
    growth: { name: 'Rozwój i magia', art: 'archmage', ids: ['Levels', 'Training', 'Magery', 'Casting'] },
    economy: { name: 'Dowodzenie i gospodarka', art: 'stats', ids: ['Command', 'Conversion', 'Merchant'] },
    world: { name: 'Rasy i warunki bitwy', art: 'campaign', ids: ['Race_Bonuses', 'Weather_Effects'] },
    controls: { name: 'Sterowanie i wskazówki', art: 'skills', ids: ['Hot_Keys', 'Tips'] }
  };
  const appendix = new Map(data.references.Appendix.map(article => [article.id, article]));
  const appendixRows = id => appendix.get(id).blocks.find(([type]) => type === 'table')[1].map(row => row.map(cell => cell.text));
  const tableRaceCodes = {
    'Barb.': 'B', 'Dem.': 'V', 'M.Kr.': 'A', 'M.Elf': 'K', 'Krasn.': 'D', 'Ist.L.': 'F',
    'W.Elf': 'E', 'Czł.': 'H', 'Mino.': 'M', 'Ork.': 'O', 'Nieum.': 'U', 'L.Elf': 'W'
  };
  const combatRaceTable = appendixRows('Race_Bonuses');
  const weatherTable = appendixRows('Weather_Effects');
  const ruleControls = { armor: 2, damage: 100, race: 'H', hero: 'H', unit: 'H', shortcuts: '' };
  const ruleActions = {
    Armor: ['combat', 'Otwórz kalkulator walki i pancerza'],
    Melee_Combat: ['combat', 'Oblicz szanse w walce wręcz'],
    Missile_Combat: ['combat', 'Oblicz szanse trafienia pociskiem'],
    Levels: ['hero-tools', 'Oblicz poziom bohatera z PD'],
    Casting: ['Spells', 'Otwórz księgę zaklęć'],
    Magery: ['hero-tools', 'Sprawdź wpływ Magii na manę i rzucanie'],
    Training: ['hero-tools', 'Sprawdź efekty Treningu'],
    Command: ['hero-tools', 'Sprawdź efekty Dowodzenia'],
    Conversion: ['hero-tools', 'Sprawdź czas przejęcia'],
    Merchant: ['hero-tools', 'Sprawdź efekty Handlu'],
    Morale: ['hero-tools', 'Sprawdź efekty Morale'],
    Race_Bonuses: ['preset', 'Sprawdź premie w konfiguratorze bohatera']
  };

  function racialCombat(heroId) {
    const column = combatRaceTable[0].findIndex(name => tableRaceCodes[name] === heroId);
    return combatRaceTable.slice(2).filter(row => row[column] && row[column] !== '-').map(row => {
      const race = playableRaces.find(item => item.id === tableRaceCodes[row[0]]);
      return row[column] === '**' ? ['Machiny oblężnicze i Golemy', '+1'] : [race.name, row[column]];
    });
  }

  function rulesOverview() {
    return '<div class="mechanics-hub rules-hub">' + Object.values(ruleGroups).map(group =>
      '<section class="mechanics-category"><a class="mechanics-category-cover" href="' +
      refHref('Appendix', group.ids[0]) + '">' + mechanicsVisual(group.art) + '<div><h3>' + group.name +
      '</h3></div></a><ul>' + group.ids.map(id => '<li><a href="' + refHref('Appendix', id) + '">' +
        mechanicsVisual(group.art, 'mechanics-tab-art') + '<span>' + escape(appendix.get(id).name) +
        '</span></a></li>').join('') + '</ul></section>').join('') + '</div>';
  }

  function ruleLookup(id) {
    const races = playableRaces.map(race => [race.id, race.name]);
    const fields = id === 'Armor' ?
      '<label>Obrażenia bazowe<input id="rule-damage" type="number" min="0" max="99999" step="1" value="' +
        ruleControls.damage + '"></label><label>Poziom pancerza<select id="rule-armor">' +
        optionList(data.damageMultiplier.map((_, level) => [level, level]), ruleControls.armor) + '</select></label>' :
      id === 'Weather_Effects' ?
        '<label>Rasa jednostek<select id="rule-race">' + optionList(races, ruleControls.race) + '</select></label>' :
      '<label>Rasa bohatera<select id="rule-hero">' + optionList(races, ruleControls.hero) +
        '</select></label><label>Rasa jednostek<select id="rule-unit">' + optionList(races, ruleControls.unit) + '</select></label>';
    return panel(({ Armor: 'Obrażenia po celnym trafieniu', Weather_Effects: 'Wpływ pogody na Walkę',
      Race_Bonuses: 'Premia Walki od bohatera' })[id], '<div class="filters mechanic-controls">' + fields +
      '</div><div id="rule-lookup" aria-live="polite">' + ruleLookupResult(id) + '</div>');
  }

  function ruleLookupResult(id) {
    if (id === 'Armor') {
      const multiplier = data.damageMultiplier[ruleControls.armor];
      return mechanicMetrics({ Mnożnik: fmt(multiplier) + '%', 'Obrażenia po pancerzu': fmt(ruleControls.damage * multiplier / 100) });
    }
    if (id === 'Weather_Effects') {
      const race = playableRaces.find(item => item.id === ruleControls.race);
      const values = weatherTable.find(row => row[0] === race.name);
      return mechanicMetrics(Object.fromEntries(weatherTable[0].slice(1).map((name, i) =>
        [name, values[i + 1] === '-' ? '0' : values[i + 1]])));
    }
    const unit = playableRaces.find(item => item.id === ruleControls.unit);
    const bonuses = racialCombat(ruleControls.hero);
    const special = ruleControls.hero === 'A' && ruleControls.unit === 'A';
    const bonus = bonuses.find(([name]) => name === unit.name)?.[1];
    return mechanicMetrics({ 'Wpływ na Walkę': special ? '+1 dla machin i Golemów' : bonus ?? '0' });
  }

  function shortcutResults() {
    const tokens = normalized(ruleControls.shortcuts).trim().split(/\s+/).filter(Boolean);
    const groups = appendix.get('Hot_Keys').blocks.filter(([type]) => type === 'table').map(([, grid]) => {
      const title = grid[0][0].text.toLocaleLowerCase('pl');
      const matches = grid.slice(1).filter(([action, key]) => {
        const text = searchable([title, action.text, key.text]);
        return tokens.every(token => text.includes(token));
      });
      return matches.length ? panel(title.charAt(0).toLocaleUpperCase('pl') + title.slice(1),
        '<dl class="rule-shortcuts">' + matches.map(([action, key]) => '<div><dt>' + escape(action.text) +
          '</dt><dd>' + escape(key.text).replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>') + '</dd></div>').join('') + '</dl>') : '';
    }).join('');
    return groups || '<p class="empty">Brak skrótów pasujących do wyszukiwania.</p>';
  }

  function rulesArticle(id) {
    const group = Object.values(ruleGroups).find(section => section.ids.includes(id));
    if (!group) return rulesOverview();
    const nav = '<nav class="reference-index" aria-label="Tematy sekcji"><a href="' + refHref('Appendix') +
      '">Wszystkie reguły</a>' + group.ids.map(code => '<a href="' + refHref('Appendix', code) + '"' +
        active(id === code) + '>' + escape(appendix.get(code).name) + '</a>').join('') + '</nav>';
    if (id === 'Hot_Keys') return nav + '<div class="filters mechanic-controls"><label>Szukaj skrótu' +
      '<input id="rule-shortcuts-query" type="search" placeholder="Klawisz lub czynność" value="' +
      escape(ruleControls.shortcuts) + '"></label></div><div id="rule-shortcuts-results">' + shortcutResults() + '</div>';
    const action = ruleActions[id];
    const content = appendix.get(id).blocks.map(([tag, value]) => {
      if (tag === 'table') return referenceTable(value, id === 'Levels' ? value[0][0].text : appendix.get(id).name);
      if (tag === 'ol' || tag === 'ul') return '<' + tag + '>' + value.map(text => '<li>' + escape(text) + '</li>').join('') + '</' + tag + '>';
      if ((id === 'Tips' && /wskazówki/i.test(value)) || (id === 'Levels' && value === 'Obliczanie PD dla bohaterów')) {
        return '<h4>' + escape(value) + '</h4>';
      }
      return '<p>' + escape(value) + '</p>';
    }).join('');
    return nav + (['Armor', 'Race_Bonuses', 'Weather_Effects'].includes(id) ? ruleLookup(id) : '') +
      panel(appendix.get(id).name, (action ? '<p class="mechanic-source"><a href="' +
        refHref(action[0], action[0] === 'hero-tools' && Object.hasOwn(heroSkills, id) ? id : '') +
        '">' + action[1] + '</a></p>' : '') + '<div class="rule-article-content">' + content + '</div>');
  }

  function referenceLinks(group, entryId) {
    const tokens = normalized(bookQuery).trim().split(/\s+/).filter(Boolean);
    const links = data.references[group].filter(article => {
      if (!tokens.length) return true;
      const body = article.blocks.flatMap(([type, value]) =>
        type === 'table' ? value.flat().map(cell => cell.text) : value);
      const text = searchable([article.name, ...body]);
      return tokens.every(token => text.includes(token));
    }).map(article => {
      const school = group === 'Spells' ? spellScope(article.id) : null;
      return '<a href="' + refHref(group, article.id) + '"' + active(article.id === entryId) + '>' +
        (school ? schoolMark(school, 'mechanics-tab-art') : mechanicsVisual(topicArt[group], 'mechanics-tab-art')) +
        escape(article.name) + '</a>';
    }).join('');
    return links ? '<nav class="reference-index" aria-label="Tematy podręcznika">' + links + '</nav>' :
      '<p class="empty">Brak pasujących tematów.</p>';
  }

  function reference(group, code) {
    const articles = data.references[group];
    const entry = articles.find(item => item.id === code) ?? articles[0];
    const index = '<div class="filters mechanic-controls"><label>Szukaj w tematach<input id="reference-query" type="search" ' +
      'placeholder="' + (group === 'Spells' ? 'Nazwa zaklęcia lub jego efekt' : 'Tytuł lub fragment treści') + '" value="' +
      escape(bookQuery) + '"></label></div><div id="reference-topics" data-article="' + escape(entry.id) + '">' +
      referenceLinks(group, entry.id) + '</div>';
    const body = entry.blocks.map(([tag, value]) => {
      if (tag === 'table') return referenceTable(value, entry.name);
      if (tag === 'ol' || tag === 'ul') return '<' + tag + '>' + value.map(text => '<li>' + escape(text) + '</li>').join('') + '</' + tag + '>';
      return '<' + tag + '>' + escape(value) + '</' + tag + '>';
    }).join('');
    return index + panel(entry.name, body);
  }

  function indexArt(group, category) {
    return ({ Cechy: 'stats', Umiejętności: 'skills', Specjalizacje: 'talent', Kaplica: 'art:BMSH', Mauzoleum: 'art:BZMA' })[category] ?? topicArt[group];
  }

  function indexEntryKey(category, row, entries) {
    return encodeURIComponent(category + '~' + (row.id ?? (entries.indexOf(row) + '-' + row.name)));
  }

  function gameIndex(group) {
    const tokens = normalized(indexFilters.query).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    const groups = Object.entries(data.indexes[group]).filter(([category]) => !indexFilters.category || category === indexFilters.category)
      .map(([category, entries]) => {
      const shown = entries.filter(row => {
        const text = searchable([row.name, row.text, row.id, row.details?.flat().join(' ')]);
        return tokens.every(token => text.includes(token));
      });
      count += shown.length;
      const art = indexArt(group, category);
      const body = shown.map(row => '<details class="index-entry mechanics-index-entry"' +
        (indexEntryKey(category, row, entries) === current.code ? ' id="index-selected" open' : '') + '><summary>' +
        mechanicsVisual(art, 'mechanics-tab-art') + '<span>' + escape(row.name) + '</span>' +
        (row.id ? ' <small>' + row.id + '</small>' : '') + '</summary>' + (row.text ? '<p>' + escape(row.text) + '</p>' : '') +
        (row.details?.length ? pairs(Object.fromEntries(row.details.map(([name, value], i) =>
          [row.details.some(([other], j) => other === name && j !== i) ? name + ' (' + (i + 1) + ')' : name, value]))) : '') +
        '</details>').join('');
      return shown.length ? panel(category, '<div class="mechanics-index-grid">' + body + '</div>') : '';
    }).join('');
    const resultLabel = isEnglish() ? (plural.select(count) === 'one' ? 'result' : 'results') :
      ({ one: 'wynik', few: 'wyniki', many: 'wyników' }[plural.select(count)] ?? 'wyniku');
    $('game-index').innerHTML = '<p class="result-count" role="status">' + fmt(count) + ' ' + resultLabel + '</p>' +
      (count ? groups : '<p class="empty">Brak wyników dla tego wyszukiwania.</p>');
  }

  function render() {
    navigation();
    const { race, tab, group, code } = current;
    if (group === 'search') {
      view.innerHTML = catalogSearchView();
      catalogSearchResults();
    } else if (group === 'combat') {
      view.innerHTML = combat();
      combatResult();
      combatOddsResult(true);
    } else if (group === 'compare') {
      view.innerHTML = comparisonView();
      comparisonResults();
    } else if (group === 'statuses') {
      view.innerHTML = statusOverview();
    } else if (group === 'mechanics' || Object.hasOwn(referenceSections, group)) {
      view.innerHTML = mechanicsOverview(group);
    } else if (group === 'hero-tools') {
      view.innerHTML = heroTools();
    } else if (group === 'preset') {
      view.innerHTML = heroPreset();
    } else if (group === 'Appendix') {
      view.innerHTML = rulesArticle(code);
    } else if (group === 'classes') {
      view.innerHTML = classesView(code);
      if ($('class-results')) classResults();
    } else if (group === 'Spells') {
      view.innerHTML = spellBook(code);
      if ($('spell-results')) spellResults(code);
    } else if (group && Object.hasOwn(data.indexes, group)) {
      const categories = keys(data.indexes[group]);
      view.innerHTML = '<div class="filters mechanic-controls"><label>Szukaj<input type="search" id="index-search" ' +
        'placeholder="Nazwa lub fragment opisu" value="' + escape(indexFilters.query) + '"></label>' +
        (categories.length > 1 ? '<label>Kategoria<select id="index-category"><option value="">Wszystkie</option>' +
          categories.map(category => '<option value="' + escape(category) + '"' + selected(category, indexFilters.category) +
            '>' + escape(category) + '</option>').join('') + '</select></label>' : '') + '</div><div id="game-index"></div>';
      gameIndex(group);
    } else if (group) view.innerHTML = reference(group, code);
    else if (tab === 'base') view.innerHTML = baseView(race);
    else if (tab === 'overview') view.innerHTML = overview(race);
    else if (tab === 'economy') view.innerHTML = economy(race);
    else {
      view.innerHTML = listView(race, tab);
      renderCatalog();
    }
  }

  function sectionNavigation() {
    const record = $('record');
    const root = record ?? view;
    if (!record && !(current.tab === 'base' || current.tab === 'overview')) return;
    const headings = [...root.querySelectorAll('.section-head > h3')];
    if (headings.length < 3) return;
    const buttons = headings.map((heading, i) => {
      heading.id = 'section-heading-' + i;
      heading.tabIndex = -1;
      return '<button type="button" data-section-target="' + heading.id + '">' + escape(heading.textContent) + '</button>';
    });
    const firstSection = headings[0].closest('.panel');
    const anchor = record ? [...record.children].find(child => child.contains(firstSection)) : firstSection;
    anchor?.insertAdjacentHTML('beforebegin', '<nav class="section-jumps" aria-label="Sekcje widoku">' +
      '<strong>Na tej stronie</strong>' + buttons.join('') + '</nav>');
  }

  function urlChanged(first = false) {
    const next = routeFromUrl();
    const newTab = current?.tab !== next.tab;
    const presetFocus = current?.group === 'preset' && next.group === 'preset' ?
      next.code && current.code !== next.code ? 'preset-profession' :
        next.profession && current.profession !== next.profession ? 'preset-speciality' : 'preset-race' : '';
    if (current?.group !== next.group) {
      bookQuery = '';
      Object.assign(indexFilters, { query: '', category: '' });
      if (next.group === 'Spells') Object.assign(spellFilters, { query: '', level: '' });
    }
    if (current?.race !== next.race || newTab) settings.kind = '';
    if (current?.race !== next.race || newTab) researchSource = '';
    if (next.code && current?.code !== next.code && Object.hasOwn(data.indexes, next.group)) Object.assign(indexFilters, { query: '', category: '' });
    if (newTab) Object.assign(settings, { search: '', sort: 'order' });
    if (next.group === 'compare' && (current?.group !== next.group || current?.code !== next.code)) {
      Object.assign(comparison, { race: '', tier: '', metric: '', order: 'best', query: '' });
    }
    if (next.group === 'combat' && next.attackerCode) {
      const race = data.races.find(item => item.id === next.attackerRace);
      if (race?.groups.units[next.attackerCode] && data.entries[next.attackerCode]?.stats?.Obrażenia > 0) {
        Object.assign(combatState, { race: race.id, attacker: next.attackerCode, attackerSkill: null, defenderSkill: null });
      }
    }
    if (next.group === 'hero-tools' && Object.hasOwn(heroSkills, next.code)) skillSettings.type = next.code;
    current = next;
    render();
    sectionNavigation();
    if (next.group === 'search') $('catalog-query').focus();
    else if (next.code && data.indexes[next.group] && $('index-selected')) $('index-selected').querySelector('summary').focus();
    else if (presetFocus) $(presetFocus).focus({ preventScroll: true });
    else if ($('record')) $('record').focus();
    else if (!first) window.scrollTo(0, 0);
  }

  $('mobile-race').addEventListener('change', event => { location.hash = event.target.value; });
  view.addEventListener('input', event => {
    const target = event.target;
    if (target.dataset.stock !== undefined) {
      const plan = economyPlan(current.race);
      plan.stock[Number(target.dataset.stock)] = target.validity.valid ? Number(target.value) : null;
      const rows = plan.stage === stageNames.length ? plan.stages.flat() : plan.stages[plan.stage];
      $('stock-balance').innerHTML = stockBalance(plan, economyTotals(rows).total);
    } else if (target.id === 'search') {
      settings.search = target.value;
      renderCatalog();
    } else if (target.id === 'catalog-query') {
      catalogSearch.query = target.value;
      catalogSearchResults();
    } else if (target.dataset.economyQuantity !== undefined && target.validity.valid) {
      const i = Number(target.dataset.economyQuantity);
      const plan = economyPlan(current.race);
      plan.stages[plan.stage][i].quantity = Number(target.value);
      updateEconomyItem(plan, i);
    } else if (target.id === 'index-search') {
      indexFilters.query = target.value;
      gameIndex(current.group);
    } else if (target.id === 'reference-query') {
      bookQuery = target.value;
      const topics = $('reference-topics');
      topics.innerHTML = referenceLinks(current.group, topics.dataset.article);
    } else if (target.id === 'rule-shortcuts-query') {
      ruleControls.shortcuts = target.value;
      $('rule-shortcuts-results').innerHTML = shortcutResults();
    } else if (target.id === 'rule-damage' && target.validity.valid && target.value !== '') {
      ruleControls.damage = Number(target.value);
      $('rule-lookup').innerHTML = ruleLookupResult(current.code);
    } else if (target.id === 'spell-query') {
      spellFilters.query = target.value;
      spellResults(current.code);
    } else if ((target.id === 'spell-skill' || target.id === 'spell-magery') && target.validity.valid && target.value !== '') {
      spellFilters[target.id.slice(6)] = Number(target.value);
      $('spell-cast-result').innerHTML = spellCastResult(allSpells.find(spell => spell.id === current.code));
    } else if (target.id === 'hero-experience' && target.validity.valid && target.value !== '') {
      heroExperience = Number(target.value);
      $('hero-progress-result').innerHTML = heroProgressResult();
    } else if (target.id === 'hero-skill-value' && target.validity.valid && target.value !== '') {
      skillSettings.value = Number(target.value);
      $('hero-skill-result').innerHTML = heroSkillResult();
    } else if (['odds-attacker', 'odds-defender'].includes(target.id) && target.validity.valid && target.value !== '') {
      combatState[target.id.slice(5) + 'Skill'] = Number(target.value);
      combatOddsResult();
    } else if (target.id === 'unit-defender-combat') {
      if (!target.validity.valid || target.value === '') return;
      defenderCombat = Number(target.value);
      $('unit-melee-result').innerHTML = meleeResult(Number(target.dataset.attackerCombat), defenderCombat);
    } else if ((target.dataset.mineResource !== undefined || target.id === 'mine-interval') && target.validity.valid && target.value !== '') {
      const plan = minePlan(current.race);
      if (target.id === 'mine-interval') plan.interval = Number(target.value);
      else {
        const { mineResource, mineField } = target.dataset;
        if (mineField === 'workers') plan.workers[mineResource] = Number(target.value);
        else plan.counts[mineResource][mineField] = Number(target.value);
      }
      $('mine-result').innerHTML = mineResult(current.race);
    } else if (target.id === 'compare-query') {
      comparison.query = target.value;
      comparisonResults();
    }
  });

  function rerenderControl(id) {
    render();
    $(id)?.focus({ preventScroll: true });
  }

  view.addEventListener('change', event => {
    const target = event.target;
    const { id, value, checked } = target;
    if (target.dataset.unitUpgrade) {
      const { race, code } = current;
      upgradesModel.toggle(race, code, unitSelection(race, code), target.dataset.unitUpgrade, checked);
      updateUnitPreview();
    } else if (target.dataset.economyToggle !== undefined) {
      const i = Number(target.dataset.economyToggle);
      const plan = economyPlan(current.race);
      plan.stages[plan.stage][i].enabled = checked;
      const quantity = view.querySelector('[data-economy-quantity="' + i + '"]');
      if (quantity) quantity.disabled = !checked;
      updateEconomyItem(plan, i);
    } else if (target.dataset.economyQuantity !== undefined) {
      const plan = economyPlan(current.race);
      target.value = plan.stages[plan.stage][Number(target.dataset.economyQuantity)].quantity;
    } else if (id === 'unit-preview-level') {
      selectedLevels.set(current.race.id + '/' + current.code, Number(value));
      updateUnitPreview();
    } else if (id === 'unit-target-armor') {
      targetArmor = Number(value);
      $('unit-damage-value').textContent = damageEstimate(Number(target.dataset.attackDamage));
    } else if (id === 'base-building') {
      location.hash = raceHref(current.race, 'base', value);
    } else if (id === 'research-source') {
      researchSource = value;
      renderCatalog();
    } else if (id === 'catalog-group') {
      catalogSearch.group = value;
      catalogSearchResults();
    } else if (id === 'index-category') {
      indexFilters.category = value;
      gameIndex(current.group);
    } else if (id === 'class-race' || id === 'class-profession') {
      classFilters[id.slice(6)] = value;
      classResults();
    } else if (id === 'preset-race' || id === 'preset-profession' || id === 'preset-speciality') {
      const { race, profession } = presetContext();
      const path = id === 'preset-race' ? [value] : id === 'preset-profession' ? [race.id, value] : [race.id, profession, value];
      location.hash = refHref('preset', path.filter(Boolean).join('/'));
    } else if (target.dataset.presetTalent) {
      const preset = presetContext();
      if (checked) preset.chosen.add(target.dataset.presetTalent);
      else preset.chosen.delete(target.dataset.presetTalent);
      presetTalents.set(preset.key, preset.chosen);
      const result = $('preset-result');
      const previousSchools = new Map([...result.querySelectorAll('[data-preset-school]')]
        .map(item => [item.dataset.presetSchool, item.open]));
      result.innerHTML = presetResults(preset, previousSchools);
    } else if (id === 'rule-armor' || id === 'rule-race' || id === 'rule-hero' || id === 'rule-unit') {
      ruleControls[id.slice(5)] = id === 'rule-armor' ? Number(value) : value;
      $('rule-lookup').innerHTML = ruleLookupResult(current.code);
    } else if (id === 'rule-damage') {
      target.value = ruleControls.damage;
    } else if (id === 'spell-level') {
      spellFilters.level = value;
      spellResults(current.code);
    } else if (id === 'spell-magery' || id === 'spell-skill') {
      target.value = spellFilters[id.slice(6)];
    } else if (id === 'hero-skill-type') {
      skillSettings.type = value;
      $('hero-skill-result').innerHTML = heroSkillResult();
    } else if (id === 'hero-skill-value' || id === 'hero-experience') {
      target.value = id === 'hero-skill-value' ? skillSettings.value : heroExperience;
    } else if (id === 'odds-mode') {
      combatState.mode = value;
      combatOddsResult(true);
    } else if (id === 'odds-attacker' || id === 'odds-defender') {
      combatOddsResult(true);
    } else if (id === 'sort' || id === 'kind') {
      settings[id] = value;
      renderCatalog();
    } else if (id === 'garrison-tower' || target.dataset.garrisonSlot !== undefined) {
      if (id === 'garrison-tower') {
        garrisonTower = value;
        $('garrison-art').innerHTML = garrisonTowerArt();
      } else {
        garrisonSlots[target.dataset.garrisonSlot] = value;
        const slot = target.closest('.garrison-slot');
        if (slot) {
          slot.dataset.occupied = Boolean(value);
          slot.querySelector('.garrison-badge').innerHTML = raceUI.icon(garrisonIcons[value] ?? 'units');
        }
      }
      $('garrison-result').innerHTML = garrisonResult();
    } else if (id === 'profile-mine-workers') {
      mineCrews.set(current.code, Number(value));
      $('profile-mine-result').innerHTML = mineProfileResult(current.code);
    } else if (id === 'mine-research') {
      minePlan(current.race).research = value;
      $('mine-result').innerHTML = mineResult(current.race);
    } else if (id === 'mine-interval' || target.dataset.mineResource !== undefined) {
      const { interval, counts, workers } = minePlan(current.race);
      const { mineResource, mineField } = target.dataset;
      target.value = id === 'mine-interval' ? interval :
        mineField === 'workers' ? workers[mineResource] : counts[mineResource][mineField];
    } else if (['compare-race', 'compare-tier', 'compare-metric', 'compare-order'].includes(id)) {
      comparison[id.slice('compare-'.length)] = value;
      comparisonResults();
    } else if (id === 'attacking-race') {
      combatState.race = value;
      combatState.attackerSkill = null;
      rerenderControl(id);
    } else if (id === 'attacker' || id === 'defender') {
      combatState[id] = value;
      combatState[id + 'Skill'] = null;
      combatResult();
      combatOddsResult(true);
    }
  });

  function updateUnitPreview() {
    const { race, code } = current;
    const enabled = race.hq ? unitSelection(race, code) : null;
    const checks = view.querySelectorAll('[data-unit-upgrade]');
    checks.forEach(input => { input.checked = enabled.has(input.dataset.unitUpgrade); });
    if (checks.length) {
      $('unit-upgrade-count').textContent = selectedUpgrades(enabled.size, checks.length);
      $('reset-unit-upgrades').disabled = !enabled.size;
      $('unit-upgrade-budget').innerHTML = unitUpgradeBudget(race, enabled);
    }
    const model = unitPreview(race, code, data.entries[code].stats, enabled);
    const picker = $('unit-preview-level');
    if (picker) {
      const auto = previewLevel(race, code, model.values);
      const automatic = recruitmentLevel(race, code, model.values) ?? unitLevels[0];
      picker.options[0].textContent = 'Automatyczny (' + automatic.level + ')';
      $('unit-level-note').textContent = levelNote(auto);
    }
    $('unit-summary').innerHTML = unitSummary(model.values);
    $('unit-progression').innerHTML = unitProgression(race, code, model.values);
    const statValues = $('unit-stat-values');
    const expanded = new Set([...statValues.querySelectorAll('details[open]')].map(item => item.dataset.statHelp));
    statValues.innerHTML = unitStats(race, code, model, enabled);
    for (const item of statValues.querySelectorAll('details[data-stat-help]')) {
      item.open = expanded.has(item.dataset.statHelp);
    }
    const armor = $('unit-armor-values');
    $('unit-status-panel').innerHTML = unitStatusPanel(code, enabled);
    if (armor) {
      const expanded = $('profile-armor-table')?.open;
      armor.innerHTML = unitArmor(data.entries[code].armor, model) + projectileDefense(race, code, enabled);
      if (expanded) $('profile-armor-table').open = true;
    }
  }

  view.addEventListener('click', event => {
    const jump = event.target.closest('[data-section-target]');
    if (jump) {
      const heading = $(jump.dataset.sectionTarget);
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'start' });
      return;
    }
    const profession = event.target.closest('[data-profession]');
    if (profession) {
      const id = profession.dataset.profession;
      classFilters.profession = classFilters.profession === id ? '' : id;
      $('class-profession').value = classFilters.profession;
      classResults();
      return;
    }
    const stage = event.target.closest('[data-economy-stage]');
    if (stage) {
      const plan = economyPlan(current.race);
      plan.stage = Number(stage.dataset.economyStage);
      view.querySelectorAll('[data-economy-stage]').forEach(button =>
        button.setAttribute('aria-pressed', button === stage));
      renderEconomyStage(current.race, plan);
      return;
    }
    if (event.target.id === 'economy-reset') {
      const plan = economyPlan(current.race);
      for (const row of plan.stages[plan.stage]) {
        row.enabled = true;
        row.quantity = row.qty;
      }
      renderEconomyStage(current.race, plan);
      return;
    }
    if (event.target.id === 'reset-unit-upgrades') {
      unitSelection(current.race, current.code).clear();
      updateUnitPreview();
      view.querySelector('[data-unit-upgrade]')?.focus({ preventScroll: true });
      return;
    }
    const display = event.target.closest('[data-card-display]');
    if (display) {
      catalogDisplay.set(catalogViewKey(), display.dataset.cardDisplay);
      view.querySelectorAll('[data-card-display]').forEach(button =>
        button.setAttribute('aria-pressed', button === display));
      renderCatalog();
      return;
    }
  });
  document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    $('main').focus();
  });
  window.addEventListener('wbc-language', () => { setFormats(); render(); sectionNavigation(); });
  window.addEventListener('hashchange', () => urlChanged());
  urlChanged(true);
  $('load-status').hidden = true;
})();
