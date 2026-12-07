(() => {
  const storageKey = 'wbc2.language';
  let language = 'en';
  try {
    if (localStorage.getItem(storageKey) === 'pl') language = 'pl';
  } catch {}

  const words = new Map(Object.entries(window.WBC2_EN));
  const register = (pl, en) => { if (pl && en && !words.has(pl)) words.set(pl, en); };
  for (const race of window.WBC2_DATA.races) {
    for (const group of Object.values(race.groups)) {
      for (const row of Object.values(group)) {
        const tier = row.name.match(/ (\d+) stopnia$/);
        const rank = row.name.match(/^(.*?) (\([IVX]+\))$/);
        if (row.english) {
          register(row.name, row.english + (tier ? ' ' + tier[1] : ''));
          if (tier) register(row.name.slice(0, tier.index), row.english);
        } else if (rank && words.has(rank[1])) register(row.name, words.get(rank[1]) + ' ' + rank[2]);
      }
    }
  }
  for (const entry of Object.values(window.WBC2_DATA.entries)) register(entry.name, entry.english);
  for (const item of window.WBC2_HERO_CATALOG.classes) {
    register(item.name, ({ icemage: 'Ice Mage', deathknight: 'Death Knight', runemaster: 'Runemaster' })[item.id] ??
      item.id[0].toUpperCase() + item.id.slice(1));
  }
  for (const school of window.WBC2_HERO_CATALOG.schools) {
    register(school.name, school.id + ' Spells');
    register(school.name.replace(/^Zwyczajne Zaklęcia$/, 'Zaklęcia Zwyczajne'), school.id + ' Spells');
  }

  const insensitive = new Map([...words].map(([key, value]) => [key.toLocaleLowerCase('pl'), value]));
  const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const phrases = [...words.keys()].filter(key => key.length > 1 && key.length < 160)
    .sort((a, b) => b.length - a.length).map(escapePattern);
  const fragments = new RegExp('(?<![\\p{L}\\p{N}])(?:' + phrases.join('|') + ')(?![\\p{L}\\p{N}])', 'giu');
  const translations = new Map();
  const passages = new Set();
  function collect(value) {
    if (typeof value === 'string') {
      if ((value.match(/\p{L}+/gu)?.length ?? 0) >= 3 && !words.has(value)) passages.add(value);
    } else if (value && typeof value === 'object') {
      for (const child of Object.values(value)) collect(child);
    }
  }
  collect(window.WBC2_DATA.entries);
  collect(window.WBC2_DATA.indexes);
  collect(window.WBC2_DATA.references);
  const knownEnglish = new Set(words.values());
  const resources = { 'Zł.': 'gold', 'Met.': 'metal', 'Kam.': 'stone', 'Kr.': 'crystal' };
  const resourceCost = /^(?:\d+ (?:Zł|Met|Kam|Kr)\.)(?: \+ \d+ (?:Zł|Met|Kam|Kr)\.)*$/u;
  const bonusStats = new Map([
    ['walki', 'Combat'], ['obrażeń', 'damage'], ['szybkości', 'Speed'], ['zasięgu', 'range'],
    ['zbroi', 'Armor'], ['magii', 'Magery'], ['mana', 'maximum mana'], ['morale', 'Morale'],
    ['rzucania zaklęć', 'Spellcasting'], ['odporności na truciznę, zarazę i efekty psychologiczne',
      'resistance to poison, disease and psychological effects']
  ]);
  const bonusTargets = new Map([
    ['jednostek rzucających czary', 'spellcasters'], ['biegaczy', 'Runners'], ['wszystkich monstrów', 'all Monsters'],
    ['upiorów i cieni', 'Spectres and Shadows'], ['wszystkich liczów', 'all Liches'], ['barbarzyńców', 'Barbarians'],
    ['grabieżców', 'Reavers'], ['wszystkich jednostek piechoty', 'all infantry'],
    ['jeźdźców i pegazów', 'Riders and Pegasi'], ['wszystkich minotaurów', 'all Minotaurs'],
    ['minotaurów, szamanów i królów minotaurów', 'Minotaurs, Shamans and Minotaur Kings'],
    ['harpii', 'Harpies'], ['ogrów', 'Ogres'], ['wilczych jeźdźców', 'Wolfriders'],
    ['strażników lodu', 'Ice Guards'], ['jednorożców', 'Unicorns'], ['bohatera', 'the hero'],
    ['wszystkich treantów', 'all Treants'], ['czarnoksiężników', 'Warlocks'],
    ['gałęziaków i sylfów', 'Twiglings and Sprites'], ['jednostek strzelających', 'ranged units'],
    ['wszystkich jednostek baśniowych', 'all Fey units'], ['wijów', 'Centipedes'],
    ['machin oblężniczych', 'siege engines'], ['bomb zapalających i dział ogniowych', 'Firebombs and Flame Cannons'],
    ['wszystkich golemów', 'all Golems'], ['wszystkich demonów', 'all Daemons'],
    ['wszystkich demonów (w tym sukkubusów, diablików i kwazytów)', 'all Daemons, including Succubi, Imps and Quasits'],
    ['zmór', 'Nightmares']
  ]);
  function gameDescription(text) {
    const sight = text.match(/^(?:Zwiększa pole widzenia o (\d+)|Premia \+(\d+) do pola widzenia)$/);
    if (sight) return 'Increases sight range by ' + (sight[1] ?? sight[2]) + '.';
    const limit = text.match(/^Zwiększa limit armii o (\d+)$/);
    if (limit) return 'Increases the army limit by ' + limit[1] + '.';
    const income = text.match(/^Premia \+(\d+) do dochod(?:u|ów) ze wszystkich kopal(?:ń|ni)$/);
    if (income) return '+' + income[1] + ' income from all mines.';
    const training = text.match(/^Premia \+(\d+) Punktów Doświadczenia dla wszystkich nowych jednostek$/);
    if (training) return '+' + training[1] + ' XP for all newly trained units.';
    const summoning = text.match(/^Przyzywane armie otrzymują premię \+(\d+) Punktów Doświadczenia$/);
    if (summoning) return 'Summoned units receive +' + summoning[1] + ' XP.';
    const morale = text.match(/^Premia \+(\d+) do Morale bohatera$/);
    if (morale) return '+' + morale[1] + ' Morale for the hero.';
    const resistance = text.match(/^Premia \+(\d+) do Odporności na truciznę, zarazę i efekty psychologiczne$/);
    if (resistance) return '+' + resistance[1] + ' resistance to poison, disease and psychological effects.';
    const dragon = text.match(/^Premia \+(\d+) do Walki i (podwójne|potrójne|poczwórne) Obrażenia przeciw Smokom dla Smoczych Rycerzy$/);
    if (dragon) return 'Dragon Knights gain +' + dragon[1] + ' Combat and deal ' +
      ({ podwójne: 'double', potrójne: 'triple', poczwórne: 'quadruple' })[dragon[2]] + ' damage to Dragons.';
    const armyHeading = text.match(/^(.+) \(premia \+(\d+) do Limitu Armii(?:, jeśli to budynek najwyższego stopnia, w przeciwnym wypadku \+(\d+))?\)$/iu);
    if (armyHeading) {
      const name = insensitive.get(armyHeading[1].replace(/\s+/g, ' ').toLocaleLowerCase('pl'));
      if (name) return name + ' (+' + armyHeading[2] + ' army limit' +
        (armyHeading[3] ? ' at the highest level, +' + armyHeading[3] + ' otherwise' : '') + ')';
    }
    const bonus = text.toLocaleLowerCase('pl').match(/^premia \+(\d+) do (.+?) dla (.+)$/u);
    if (!bonus) return undefined;
    const stat = bonus[2].split(' i ').map(item => bonusStats.get(item));
    const target = bonusTargets.get(bonus[3]);
    if (stat.every(Boolean) && target) return '+' + bonus[1] + ' ' + stat.join(' and ') + ' for ' + target + '.';
    return undefined;
  }

  function english(text) {
    const trimmed = text.trim();
    const direct = words.get(trimmed) ?? translations.get(trimmed) ?? insensitive.get(trimmed.toLocaleLowerCase('pl'));
    if (direct) return text.replace(trimmed, () => direct);
    if (knownEnglish.has(trimmed)) return text;
    if (resourceCost.test(trimmed)) return text.replace(/(?:Zł|Met|Kam|Kr)\./gu, key => resources[key]);
    const description = gameDescription(trimmed);
    if (description) return text.replace(trimmed, () => description);
    const armyLimit = trimmed.match(/^Zwiększa limit armii o (\d+), jeśli jest to (.+?) najwyższego stopnia(?:, w przeciwnym wypadku o (\d+))?$/u);
    if (armyLimit && words.has(armyLimit[2])) {
      return text.replace(trimmed, () => 'Raises the army limit by ' + armyLimit[1] + ' when ' +
        words.get(armyLimit[2]) + ' reaches its highest level' + (armyLimit[3] ? ', or by ' + armyLimit[3] + ' otherwise.' : '.'));
    }
    if (/[·|]/.test(trimmed)) return text.split(/([·|])/).map(part => /[·|]/.test(part) ? part : english(part)).join('');
    if (passages.has(trimmed) && /\p{L}{2,}/u.test(text.replace(fragments, ''))) return text;
    return text.replace(fragments, value => insensitive.get(value.toLocaleLowerCase('pl')) ?? value);
  }

  let translator;
  let translatorLoading;
  const pending = new Map();
  function translatePassage(node, source) {
    if (!translator || !node.isConnected || translations.has(source)) return;
    if (!pending.has(source)) {
      pending.set(source, translator.translate(source).then(result => translations.set(source, result))
        .catch(() => {}).finally(() => pending.delete(source)));
    }
    pending.get(source).then(() => {
      if (language === 'en' && node.isConnected && node.data.trim() === source && translations.has(source)) visit(node);
    });
  }

  const original = new WeakMap();
  const attributes = ['aria-label', 'placeholder', 'title', 'label'];
  function localize(node, field, read, write) {
    const values = original.get(node) ?? new Map();
    const value = read();
    let record = values.get(field);
    if (!record || record.output !== value) record = { source: value };
    const next = language === 'pl' ? record.source : english(record.source);
    record.output = next;
    values.set(field, record);
    original.set(node, values);
    if (value !== next) write(next);
  }
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.data.trim() || !node.parentElement || node.parentElement.closest('script,style,svg,#site-language')) return;
      localize(node, 'text', () => node.data, value => { node.data = value; });
      const source = node.data.trim();
      if (language === 'en' && passages.has(source) && !node.parentElement.closest('details:not([open])'))
        translatePassage(node, source);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style,svg,#site-language')) return;
    if (node.matches('option:not([value])')) node.value = node.textContent;
    for (const attr of attributes) if (node.hasAttribute(attr)) {
      localize(node, attr, () => node.getAttribute(attr), value => node.setAttribute(attr, value));
    }
    for (const child of node.childNodes) visit(child);
  }
  const selector = document.getElementById('site-language');
  selector.value = language;
  document.documentElement.lang = language;
  selector.addEventListener('change', () => {
    language = selector.value === 'pl' ? 'pl' : 'en';
    document.documentElement.lang = language;
    try { localStorage.setItem(storageKey, language); } catch {}
    window.dispatchEvent(new Event('wbc-language'));
    visit(document.body);
    visit(document.querySelector('title'));
  });
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'childList') for (const node of record.addedNodes) visit(node);
      else visit(record.target);
    }
  });
  for (const root of [document.body, document.querySelector('title')]) {
    visit(root);
    observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
  }
  const download = document.getElementById('translate-passages');
  const pair = { sourceLanguage: 'pl', targetLanguage: 'en' };
  async function enableTranslator() {
    if (translatorLoading || translator) return;
    download.disabled = true;
    translatorLoading = true;
    try {
      translator = await window.Translator.create(pair);
      download.hidden = true;
      if (language === 'en') visit(document.body);
    } catch {}
    finally {
      translatorLoading = false;
      download.disabled = false;
    }
  }
  async function checkTranslator() {
    download.hidden = true;
    if (language !== 'en' || !window.Translator || translator) return;
    try {
      const status = await window.Translator.availability(pair);
      if (language !== 'en') return;
      if (status === 'available') await enableTranslator();
      else if (status === 'downloadable' || status === 'downloading') download.hidden = false;
    } catch {}
  }
  download.addEventListener('click', enableTranslator);
  document.addEventListener('toggle', event => {
    if (language === 'en' && translator && event.target.open) visit(event.target);
  }, true);
  window.addEventListener('wbc-language', checkTranslator);
  checkTranslator();
  window.WBC2_LANGUAGE = { english, get code() { return language; } };
})();
