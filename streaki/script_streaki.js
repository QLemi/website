const galleryButton = document.getElementById('layout-toggle');
const detail = document.getElementById('streak-detail');
const board = document.getElementById('streak-grid');
const step = 4;
const cardSizes = new ResizeObserver(entries => {
  for (const {target, borderBoxSize} of entries) {
    const height = borderBoxSize[0].blockSize;
    if (height) target.style.setProperty('--streak-card-rows', Math.ceil((height + 20) / step));
  }
});

function sizeGallery() {
  cardSizes.disconnect();
  const cards = [...board.querySelectorAll('.card')];
  const gallery = document.body.dataset.layout === 'Gallery';
  const heights = gallery ? cards.map(card => card.getBoundingClientRect().height) : [];
  cards.forEach((card, i) => {
    if (gallery) {
      card.style.setProperty('--streak-card-rows', Math.ceil((heights[i] + 20) / step));
      cardSizes.observe(card, {box:'border-box'});
    } else card.style.removeProperty('--streak-card-rows');
  });
}

function setLayout(ranking) {
  document.body.dataset.layout = ranking ? 'Ranking' : 'Gallery';
  galleryButton.setAttribute('aria-checked', String(ranking));
  sizeGallery();
}
galleryButton.addEventListener('click', () => setLayout(document.body.dataset.layout !== 'Ranking'));
function arrangeResults(results, characters) {
  const max = Math.max(1, ...characters.map(c => c.best));
  results.querySelectorAll('.card').forEach((card, i) => {
    card.style.setProperty('--score', characters[i].best / max * 100 + '%');
    if (i < 6) card.querySelector('img').loading = 'eager';
    if (characters[i].groups.some(g => g.current)) card.classList.add('ongoing');
  });
  sizeGallery();
}



const profileLink = document.querySelector('.steam-chip');
if (profileLink) {
  const profileUrl = STREAKI_CONFIG.PROFILE_URL?.trim();
  const profileLabel = STREAKI_CONFIG.PROFILE_LABEL?.trim();
  if (profileUrl && profileLabel && /^https?:\/\//i.test(profileUrl)) {
    profileLink.hidden = false;
    profileLink.href = profileUrl;
    profileLink.title = 'Steam - ' + profileLabel;
    profileLink.querySelector('.steam-chip-txt').textContent = profileLabel;
  } else {
    profileLink.hidden = true;
    profileLink.removeAttribute('href');
  }
}
let latestRefresh = 0;
let refreshController = null;
function validCount(raw) {
  const text = String(raw ?? '').trim();
  if (!/^\d+$/.test(text)) return null;
  const value = Number(text);
  return Number.isSafeInteger(value) ? value : null;
}
async function fetchSourceCSV(gid, signal) {
  const url = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/export?format=csv&gid=' + encodeURIComponent(gid);
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();else signal?.addEventListener('abort', abort, {
    once: true
  });
  const timer = setTimeout(abort, 15000);
  try {
    const response = await fetch(url, {
      signal: controller.signal
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const text = (await response.text()).replace(/^\uFEFF/, '');
    if (/^\s*</.test(text)) throw new Error('The source returned a page instead of CSV data.');
    return parseCSV(text);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
function renderSourceReports(reports) {
  const host = document.getElementById('source-reports');
  if (!host) return;
  host.replaceChildren();
  const issues = reports.filter(report => report.status === 'error' || report.warnings.length);
  host.hidden = issues.length === 0;
  issues.forEach(report => {
    const notice = document.createElement('div');
    notice.className = 'source-notice source-notice-' + report.status;
    const message = document.createElement('span');
    message.textContent = report.name + ': ' + (report.status === 'error' ? report.error : 'Skipped invalid values: ' + report.warnings.length + '.');
    notice.appendChild(message);
    if (report.warnings.length) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Invalid values';
      const list = document.createElement('ul');
      report.warnings.forEach(warning => {
        const item = document.createElement('li');
        item.textContent = warning;
        list.appendChild(item);
      });
      details.append(summary, list);
      notice.appendChild(details);
    }
    host.appendChild(notice);
  });
}
const SHEET_ID = STREAKI_CONFIG.SHEET_ID;
const SHEET_MAIN_GID = STREAKI_CONFIG.SHEET_MAIN_GID;
const SHEET_INNE_GID = STREAKI_CONFIG.SHEET_INNE_GID;
const SHEET_PLAY_GID = String(STREAKI_CONFIG.SHEET_PLAY_GID ?? '');
const hasConfiguredSources = [SHEET_ID, SHEET_MAIN_GID, SHEET_INNE_GID, SHEET_PLAY_GID]
  .every(value => String(value ?? '').trim().length > 0);
let PORTRAIT_MAP = {};
const PLACEHOLDER_IMG = STREAKI_CONFIG.PLACEHOLDER_IMG;
const TAG_LABELS = STREAKI_CONFIG.TAG_LABELS;
let cachedCharacters = null;
let enabledTags = {
  K: true,
  S: true,
  O: true,
  P: true
};
let searchQuery = '';
let statusFilter = 'all';
let multipleAttemptsOnly = false;
let minimumScore = 0;
let selectedWincons = new Set();
let availableWincons = new Map();
let streakView = 'streaks';
let sortMode = 'best-desc';
let linkedResultId = '';
const drawerAnimations = new WeakMap();
function parseCSV(text) {
  const rows = [];
  let current = [];
  let inQuotes = false;
  let field = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') inQuotes = false;else field += char;
    } else {
      if (char === '"') inQuotes = true;else if (char === ',') {
        current.push(field);
        field = '';
      } else if (char === '\n' || char === '\r' && next === '\n') {
        current.push(field);
        rows.push(current);
        current = [];
        field = '';
        if (char === '\r') i++;
      } else if (char === '\r') {
        current.push(field);
        rows.push(current);
        current = [];
        field = '';
      } else field += char;
    }
  }
  if (field || current.length) {
    current.push(field);
    rows.push(current);
  }
  return rows;
}
function parseTags(raw) {
  const up = (raw || '').toUpperCase();
  const tags = [];
  const seen = new Set();
  for (let i = 0; i < up.length; i++) {
    const ch = up[i];
    if ((ch === 'K' || ch === 'S' || ch === 'O' || ch === 'P') && !seen.has(ch)) {
      seen.add(ch);
      tags.push(ch);
    }
  }
  return tags;
}
function typeFromTags(tags) {
  if (!tags || !tags.length) return 'killer';
  const first = tags[0];
  if (first === 'S') return 'survivor';
  if (first === 'O') return 'other';
  if (first === 'P') return 'playthrough';
  return 'killer';
}
function mergeTagsOrdered(streaks) {
  const seen = new Set();
  const out = [];
  streaks.forEach(s => {
    (s.tags || []).forEach(t => {
      if (!seen.has(t)) {
        seen.add(t);
        out.push(t);
      }
    });
  });
  return out;
}
function tagsHtml(tags) {
  return (tags || []).map(t => `<span class="role-tag tag-${t}">${TAG_LABELS[t] || t}</span>`).join('');
}
function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function typeClass(type) {
  if (type === 'survivor') return ' survivor';
  if (type === 'other') return ' other';
  if (type === 'playthrough') return ' playthrough';
  return '';
}

function teamEmblemClass(image) {
  return /(?:^|\/)assets\/(?:virtus|exilium)\.webp(?:\?|$)/i.test(image || '') ? ' team-emblem' : '';
}
async function loadSheet(gid, mode, signal, warnings = []) {
  const rows = await fetchSourceCSV(gid, signal);
  if (!rows.some(row => row.some(cell => cell.trim()))) return [];
  let headerRowIndex = -1;
  for (let i = 0; i < Math.min(rows.length, 15); i++) {
    const names = rows[i].filter(c => c && c.trim().length > 2);
    if (names.length >= 2) {
      headerRowIndex = i;
      break;
    }
  }
  if (headerRowIndex === -1) throw new Error('Could not recognize the source table.');
  const header = rows[headerRowIndex];
  const dataStart = headerRowIndex + 1;
  const positions = [];
  for (let col = 0; col < header.length; col++) {
    const name = (header[col] || '').trim();
    if (name) positions.push({
      col,
      name
    });
  }
  const characters = [];
  for (const {
    col,
    name
  } of positions) {
    const streaks = [];
    for (let r = dataStart; r < rows.length; r++) {
      const row = rows[r];
      let category, valueRaw, checkRaw, tags;
      if (mode === 'inne') {
        tags = parseTags(row[col]);
        const wincon = (row[col + 1] || '').trim();
        category = wincon || name;
        valueRaw = (row[col + 2] || '').trim();
        checkRaw = (row[col + 3] || '').trim().toUpperCase();
        if (!tags.length) tags = ['S'];
      } else {
        tags = ['K'];
        category = (row[col] || '').trim();
        valueRaw = (row[col + 1] || '').trim();
        checkRaw = (row[col + 2] || '').trim().toUpperCase();
      }
      if (!valueRaw) continue;
      const value = validCount(valueRaw);
      if (value === null) {
        warnings.push('Row ' + (r + 1) + ', ' + name + ': ' + valueRaw);
        continue;
      }
      const isFinished = checkRaw === 'TRUE' || checkRaw === 'CHECKED' || checkRaw === '\u2713' || checkRaw === 'YES';
      streaks.push({
        category: category || 'Streak',
        value,
        active: !isFinished,
        tags
      });
    }
    if (streaks.length > 0) {
      const charTags = mode === 'inne' ? mergeTagsOrdered(streaks) : ['K'];
      characters.push({
        image: PORTRAIT_MAP[name] || '',
        name,
        type: typeFromTags(charTags),
        tags: charTags,
        streaks
      });
    }
  }
  return characters;
}
async function loadPlaythroughSheet(signal, warnings = []) {
  if (!SHEET_PLAY_GID) return [];
  const rows = await fetchSourceCSV(SHEET_PLAY_GID, signal);
  if (!rows.some(row => row.some(cell => cell.trim()))) return [];
  if (rows.length < 6) throw new Error('Could not recognize the playthrough table.');
  const cell = (r, c) => {
    if (r < 0 || r >= rows.length) return '';
    const row = rows[r] || [];
    return (row[c] || '').trim();
  };
  const num = value => String(value ?? '').trim() ? validCount(value) : 0;
  const out = [];
  const maxCols = Math.max(0, ...rows.map(r => r.length));
  for (let col = 1; col < maxCols; col += 2) {
    const name = cell(5, col);
    if (!name) continue;
    const fields = {
      type: cell(6, col),
      games: cell(7, col),
      k4: cell(8, col),
      k3: cell(9, col),
      k2: cell(10, col),
      k1: cell(11, col),
      k0: cell(12, col),
      note: cell(13, col),
      noteDate: cell(13, col + 1)
    };
    const notes = [];
    for (let r = 14; r < rows.length; r++) {
      const value = cell(r, col);
      const caption = cell(r, col + 1);
      if (!value && !caption) {
        const nVal = cell(r + 1, col);
        const nCap = cell(r + 1, col + 1);
        if (!nVal && !nCap) break;
        continue;
      }
      notes.push({
        value,
        caption: caption || value
      });
    }
    const invalid = ['games', 'k4', 'k3', 'k2', 'k1', 'k0'].filter(key => String(fields[key] || '').trim() && validCount(fields[key]) === null);
    if (invalid.length) {
      invalid.forEach(key => warnings.push(name + ', ' + key + ': ' + fields[key]));
      continue;
    }
    out.push(buildPlayEntry(name, fields, notes, num));
  }
  return out;
}
function buildPlayEntry(name, fields, details, num) {
  const typeRaw = normSafe(fields.type);
  let playType = 'challenge';
  if (typeRaw === 'session' || typeRaw === 'sesja' || typeRaw === 'log' || typeRaw === 'session-killer' || typeRaw === 'session killer' || typeRaw === 'killer-session' || typeRaw === 'killer session') playType = 'session';
  if (typeRaw === 'survivor' || typeRaw === 'surv' || typeRaw === 'surw' || typeRaw === 'session-survivor' || typeRaw === 'session survivor' || typeRaw === 'survivor-session' || typeRaw === 'survivor session') playType = 'survivor';
  const g = num(fields.games);
  const [a4, a3, a2, a1, a0] = [fields.k4, fields.k3, fields.k2, fields.k1, fields.k0].map(num);
  const note = (fields.note || '').trim();
  const noteDate = (fields.noteDate || '').trim();
  const isSurv = playType === 'survivor';
  const escapes = isSurv ? a4 : 0;
  const deaths = isSurv ? a3 : 0;
  const sortVal = isSurv ? escapes || g : a4 || g || details.length;
  return {
    name,
    type: 'playthrough',
    tags: ['P'],
    play: {
      playType,
      games: g,
      k4: isSurv ? 0 : a4,
      k3: isSurv ? 0 : a3,
      k2: isSurv ? 0 : a2,
      k1: isSurv ? 0 : a1,
      k0: isSurv ? 0 : a0,
      escapes,
      deaths,
      note,
      noteDate,
      details
    },
    streaks: [{
      category: note || playType,
      value: sortVal,
      active: true,
      tags: ['P']
    }]
  };
}
function normSafe(s) {
  return (s || '').trim().toLowerCase();
}
function canonicalWincon(value) {
  const key = normSafe(value).replace(/\s+/g, ' ');
  return Object.hasOwn(STREAK_WINCON_ALIASES, key) ? STREAK_WINCON_ALIASES[key] : key;
}
function streakLinkId(key) {
  let hash = 0xcbf29ce484222325n;
  for (const char of key) hash = BigInt.asUintN(64, (hash ^ BigInt(char.codePointAt(0))) * 0x100000001b3n);
  return hash.toString(36);
}
function seriesDetails(name, roles, wincon) {
  const key = [STREAKI_CONFIG.page, normSafe(name), roles, wincon].join('|');
  const metadata = Object.hasOwn(STREAK_SERIES_METADATA, key) ? STREAK_SERIES_METADATA[key] : {};
  const id = /^[a-z0-9-]{1,40}$/.test(metadata.id || '') ? metadata.id : streakLinkId(key);
  const defaults = Object.hasOwn(STREAK_WINCON_RULES, wincon) ? STREAK_WINCON_RULES[wincon] : {};
  const base = metadata.rules?.description != null ? {} : defaults;
  return { id, rules: { ...base, ...metadata.rules } };
}
function readStreakStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function writeStreakStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
const sourcesKey = 'dbd-streaks:sources:v1:' + STREAKI_CONFIG.page + ':' + [SHEET_ID, SHEET_MAIN_GID, SHEET_INNE_GID, SHEET_PLAY_GID].join(':');
let sourceSnapshots = readStreakStorage(sourcesKey, []);
if (!Array.isArray(sourceSnapshots)) sourceSnapshots = [];

function charactersFromSnapshots(snapshots) {
  const [main = [], other = [], play = []] = snapshots.map(snapshot => snapshot?.characters || []);
  const characters = new Map();
  for (const entry of [...main, ...other]) {
    if (play.length && entry.tags?.length === 1 && entry.tags[0] === 'P') continue;
    const key = normSafe(entry.name);
    const previous = characters.get(key);
    if (previous) {
      previous.streaks.push(...entry.streaks);
    } else {
      characters.set(key, {
        ...entry,
        image: PORTRAIT_MAP[entry.name] || entry.image,
        streaks: [...entry.streaks]
      });
    }
  }
  return [...characters.values(), ...play];
}
async function loadCharactersFromSheet(signal) {
  const sources = [{
    name: 'Killer streaks',
    load: warnings => loadSheet(SHEET_MAIN_GID, 'main', signal, warnings)
  }, {
    name: 'Other streaks',
    load: warnings => loadSheet(SHEET_INNE_GID, 'inne', signal, warnings)
  }, {
    name: 'Playthrough',
    load: warnings => loadPlaythroughSheet(signal, warnings)
  }];
  const warnings = sources.map(() => []);
  const results = await Promise.allSettled(sources.map((source, i) => source.load(warnings[i])));
  const reports = results.map((result, i) => {
    const ok = result.status === 'fulfilled';
    const previous = sourceSnapshots[i];
    const error = ok ? '' : (result.reason?.name === 'AbortError' ? 'Request timed out.' : String(result.reason?.message || result.reason));
    const cached = !ok && previous
      ? ' Showing cached data from ' + new Date(previous.loadedAt).toLocaleString() + '.'
      : '';
    return {
      name: sources[i].name,
      warnings: warnings[i],
      status: ok ? (warnings[i].length ? 'warning' : 'ok') : 'error',
      error: error + cached
    };
  });
  const snapshots = results.map((result, i) => result.status === 'fulfilled'
    ? { characters: result.value, loadedAt: Date.now() }
    : sourceSnapshots[i] || null);
  return { snapshots, reports };
}
function groupStreaksByCategory(streaks, name) {
  const map = new Map();
  for (const attempt of streaks) {
    const wincon = canonicalWincon(attempt.category);
    if (!wincon) continue;
    const tags = attempt.tags?.length ? attempt.tags : ['K'];
    const roles = [...new Set(tags)].sort().join('');
    const key = roles + '|' + wincon;
    if (!map.has(key)) {
      map.set(key, {
        ...seriesDetails(name, roles, wincon),
        category: attempt.category,
        wincon,
        attempts: [],
        tags
      });
    }
    map.get(key).attempts.push(attempt);
  }
  return [...map.values()].map(group => {
    const ranked = group.attempts.toSorted((a, b) => b.value - a.value || Number(b.active) - Number(a.active));
    const active = ranked.filter(attempt => attempt.active);
    const finished = ranked.find(attempt => !attempt.active);
    const dated = ranked.every(attempt => Number.isFinite(Date.parse(attempt.date)));
    return {
      ...group,
      attempts: dated ? ranked.toSorted((a, b) => Date.parse(b.date) - Date.parse(a.date)) : ranked,
      dated,
      record: ranked[0],
      best: ranked[0].value,
      current: active[0] || null,
      finishedScore: finished?.value,
      isBestActive: ranked[0].active,
      activeAttempt: ranked[0].active ? null : active[0] || null,
      hasHistory: ranked.length > 1,
      attemptCount: ranked.length
    };
  }).sort((a, b) => b.best - a.best);
}
function filterCharacters(characters) {
  const terms = normSafe(searchQuery).split(/\s+/).filter(Boolean);
  const visible = characters.map(c => {
    const isPlaythrough = c.type === 'playthrough' || c.play;
    const groups = (c.groups || groupStreaksByCategory(c.streaks, c.name)).filter(group => {
      if (!group.tags.some(tag => enabledTags[tag])) return false;
      const category = isPlaythrough ? 'playthrough' : group.wincon;
      const searchable = normSafe([c.name, group.category, category].join(' '));
      if (terms.some(term => !searchable.includes(term))) return false;
      if (selectedWincons.size && !selectedWincons.has(category)) return false;
      if (multipleAttemptsOnly && !group.hasHistory) return false;
      const score = statusFilter === 'active' ? group.current?.value :
        statusFilter === 'finished' ? group.finishedScore : group.best;
      return score !== undefined && score >= minimumScore;
    });
    if (!groups.length) return null;
    const current = Math.max(...groups.map(group => group.current?.value ?? -1));
    if (sortMode === 'current') {
      groups.sort((a, b) => (b.current?.value ?? -1) - (a.current?.value ?? -1) || b.best - a.best);
    }
    return { ...c, groups, tags: mergeTagsOrdered(groups), best: Math.max(...groups.map(group => group.best)), current };
  }).filter(Boolean);
  const compare = (a, b) => {
    const byName = a.name.localeCompare(b.name, 'en');
    if (sortMode === 'best-asc') return a.best - b.best || byName;
    if (sortMode === 'name') return byName || b.best - a.best;
    if (sortMode === 'current') return b.current - a.current || b.best - a.best || byName;
    if (sortMode === 'attempts') {
      const attemptsA = a.groups.reduce((sum, group) => sum + group.attemptCount, 0);
      const attemptsB = b.groups.reduce((sum, group) => sum + group.attemptCount, 0);
      return attemptsB - attemptsA || b.best - a.best || byName;
    }
    return b.best - a.best || byName;
  };
  return visible.sort(compare);
}
function updateFilterSummary(characters) {
  const count = document.getElementById('filter-summary-count');
  const active = document.getElementById('filter-summary-active');
  const clear = document.getElementById('clear-filters');
  if (!count || !active || !clear) return;
  const streakCharacters = (characters || []).filter(character => character.type !== 'playthrough' && !character.play);
  const streakCount = streakCharacters.reduce((sum, character) => sum + (character.groups || []).length, 0);
  const playthroughCount = (characters || []).length - streakCharacters.length;
  const counts = [];
  if (streakCount || !playthroughCount) counts.push(`${streakCount} ${streakCount === 1 ? 'streak' : 'streaks'}`);
  if (streakCharacters.length) counts.push(`${streakCharacters.length} ${streakCharacters.length === 1 ? 'character' : 'characters'}`);
  if (playthroughCount) counts.push(`${playthroughCount} ${playthroughCount === 1 ? 'playthrough' : 'playthroughs'}`);
  count.textContent = counts.join(' · ');
  const filters = [];
  const roleLabels = [['K', 'Killer'], ['S', 'Survivor'], ['O', 'Both']].filter(([tag]) => enabledTags[tag]).map(([, label]) => label);
  if (roleLabels.length < 3) filters.push(`Roles: ${roleLabels.join(', ') || 'none'}`);
  if (statusFilter !== 'all') filters.push(statusFilter === 'active' ? 'Active only' : 'Finished only');
  if (multipleAttemptsOnly) filters.push('Multiple attempts');
  if (minimumScore) filters.push(`Min. ${statusFilter === 'all' ? '' : statusFilter + ' '}score: ${minimumScore}`);
  selectedWincons.forEach(key => filters.push(`Wincon: ${availableWincons.get(key) || key}`));
  if (searchQuery.trim()) filters.push(`Search: ${searchQuery.trim()}`);
  active.innerHTML = filters.map(label => `<span class="filter-summary-chip">${escapeHtml(label)}</span>`).join('');
  clear.hidden = filters.length === 0;
}
function updateWinconOptions(characters) {
  const options = document.getElementById('wincon-filter-options');
  if (!options) return;
  availableWincons = new Map();
  const winconCounts = new Map();
  (characters || []).filter(character => character.type !== 'playthrough' && !character.play).forEach(character => (character.streaks || []).forEach(streak => {
    const label = String(streak.category || '').trim();
    const key = canonicalWincon(label);
    if (!label || key === 'playthrough') return;
    if (!availableWincons.has(key)) availableWincons.set(key, label);
    winconCounts.set(key, (winconCounts.get(key) || 0) + 1);
  }));
  const sortedWincons = [...availableWincons.entries()].sort(([keyA, labelA], [keyB, labelB]) => winconCounts.get(keyB) - winconCounts.get(keyA) || labelA.localeCompare(labelB, 'en'));
  availableWincons.set('playthrough', 'Playthrough');
  options.innerHTML = sortedWincons.map(([, label]) => `<option value="${escapeHtml(label)}"></option>`).join('') + '<option value="Playthrough"></option>';
  selectedWincons = new Set([...selectedWincons].filter(key => availableWincons.has(key)));
  renderSelectedWincons();
}
function renderSelectedWincons() {
  const container = document.getElementById('wincon-filter-selected');
  if (!container) return;
  container.innerHTML = [...selectedWincons].map(key => {
    const label = availableWincons.get(key) || key;
    return `<button type="button" class="wincon-filter-chip" data-remove-wincon="${escapeHtml(key)}" aria-label="Remove ${escapeHtml(label)} filter"><span>${escapeHtml(label)}</span><b aria-hidden="true">×</b></button>`;
  }).join('');
}
function addWinconFilter() {
  const input = document.getElementById('wincon-filter-input');
  const feedback = document.getElementById('wincon-filter-feedback');
  const key = canonicalWincon(input.value);
  if (!availableWincons.has(key) || selectedWincons.has(key)) {
    feedback.hidden = false;
    feedback.textContent = selectedWincons.has(key) ? 'This win condition is already selected.' : 'Choose a win condition from the list.';
    input.focus();
    return;
  }
  feedback.hidden = true;
  selectedWincons.add(key);
  input.value = '';
  renderSelectedWincons();
  renderCharacters();
  input.focus();
  closeWincon();
}
function updateStats(characters) {
  const streakChars = characters.filter(c => c.type !== 'playthrough' && !c.play);
  const totalGroups = streakChars.reduce((sum, c) => sum + (c.groups ? c.groups.length : 0), 0);
  const activeCount = streakChars.reduce((sum, c) => {
    if (!c.groups) return sum;
    return sum + c.groups.filter(g => g.isBestActive || g.activeAttempt).length;
  }, 0);
  const best = streakChars.length ? Math.max(...streakChars.map(c => c.best || 0)) : 0;
  const elChars = document.getElementById('total-characters');
  const elStreaks = document.getElementById('total-streaks');
  const elBest = document.getElementById('best-streak');
  const elActive = document.getElementById('active-count');
  if (elChars) elChars.textContent = streakChars.length;
  if (elStreaks) elStreaks.textContent = totalGroups;
  if (elBest) elBest.textContent = best;
  if (elActive) elActive.textContent = activeCount;
}
let steamExportRows = [];
let steamExportSelected = new Set();
function buildSteamExportRows(characters) {
  const rows = [];
  (characters || []).filter(c => !c.play && c.type !== 'playthrough').forEach(c => {
    const groups = c.groups || groupStreaksByCategory(c.streaks || [], c.name);
    groups.forEach(g => {
      const tags = g.tags && g.tags.length ? g.tags : c.tags || ['K'];
      rows.push({
        id: `best-${rows.length}`,
        seriesId: g.id,
        order: rows.length,
        name: c.name,
        category: g.category,
        value: g.best,
        active: g.isBestActive,
        tags
      });
      if (g.activeAttempt) {
        rows.push({
          id: `current-${rows.length}`,
          seriesId: g.id,
          order: rows.length,
          name: c.name,
          category: g.category,
          value: g.activeAttempt.value,
          active: true,
          tags
        });
      }
    });
  });
  return rows;
}
function steamExportMatchingIds() {
  const roles = [...document.querySelectorAll('.steam-export-role-filter input:checked')].map(input => input.value);
  const statuses = [...document.querySelectorAll('.steam-export-status-filter input:checked')].map(input => input.value);
  const min = Number(document.getElementById('steam-export-min').value || 0);
  const max = Number(document.getElementById('steam-export-max').value || 0);
  const characters = new Set([...document.querySelectorAll('.steam-export-character-options input:checked')].map(input => input.value));
  const query = document.getElementById('steam-export-search').value.trim().toLowerCase();
  return new Set(steamExportRows.filter(row =>
    roles.some(role => row.tags.includes(role))
    && statuses.includes(row.active ? 'active' : 'completed')
    && row.value >= min
    && (max <= 0 || row.value <= max)
    && characters.has(row.name)
    && (!query || `${row.name} ${row.category}`.toLowerCase().includes(query))
  ).map(row => row.id));
}
function selectFilteredSteamRows() {
  steamExportSelected = steamExportMatchingIds();
  updateSteamExport();
}
function steamExportOrderedRows(rows, matchingIds) {
  const sort = document.getElementById('steam-export-sort').value;
  return rows.slice().sort((a, b) => {
    const matchOrder = Number(matchingIds.has(b.id)) - Number(matchingIds.has(a.id));
    if (matchOrder) return matchOrder;
    if (sort === 'high') return b.value - a.value || a.order - b.order;
    if (sort === 'low') return a.value - b.value || a.order - b.order;
    if (sort === 'name') return a.name.localeCompare(b.name) || b.value - a.value || a.order - b.order;
    return a.order - b.order;
  });
}
function steamExportText(matchingIds = steamExportMatchingIds()) {
  const selected = steamExportOrderedRows(steamExportRows.filter(row => steamExportSelected.has(row.id)), matchingIds);
  const format = document.getElementById('steam-export-format').value;
  const profilePage = new URL(STREAKI_CONFIG.page, STREAKS_PUBLIC_URL);
  const header = `[h2]You can check my streaks [url=${profilePage.href}] HERE [/url][/h2]`;
  if (format === 'compact') {
    return selected.map(row => `${row.name} - ${row.category}: ${row.value}${row.active ? ' [ONGOING]' : ''}`).join('\n');
  }
  if (format === 'role') {
    const roles = [['K', 'KILLER'], ['S', 'SURVIVOR'], ['O', 'BOTH']];
    const groupedText = roles.map(([tag, label]) => {
      const group = selected.filter(row => (row.tags[0] || 'K') === tag);
      return group.length ? `[h2]${label}[/h2]\n${group.map(formatSteamProfileLine).join('\n')}` : '';
    }).filter(Boolean).join('\n\n');
    return groupedText ? `${header}\n\n${groupedText}` : header;
  }
  const completed = selected.filter(row => !row.active);
  const ongoing = selected.filter(row => row.active);
  let text = header;
  if (completed.length) text += `\n\n${completed.map(formatSteamProfileLine).join('\n')}`;
  if (ongoing.length) text += `${completed.length ? '\n\n-----------------------------------------------------------------------------------------------------------\n\n' : '\n\n'}${ongoing.map(formatSteamProfileLine).join('\n')}`;
  return text;
}
function formatSteamProfileLine(row) {
  const title = `[b][u]${row.name} ${row.category} [/u][/b]`;
  return row.active ? `${title} - (still ongoing) [b]${row.value}[/b]` : `${title} - [b]${row.value}[/b]`;
}
function updateSteamExport() {
  const list = document.getElementById('steam-export-list');
  const matchingIds = steamExportMatchingIds();
  const rowHtml = row => `
        <label class="steam-export-row ${row.active ? 'is-ongoing' : ''} ${matchingIds.has(row.id) ? '' : 'outside-filter'}" title="${escapeHtml(row.category)}">
          <input type="checkbox" data-export-id="${row.id}" ${steamExportSelected.has(row.id) ? 'checked' : ''}>
          <span class="steam-export-row-main"><strong>${escapeHtml(row.category)}</strong></span>
          <span class="steam-export-row-result">${matchingIds.has(row.id) ? row.active ? 'ONGOING · ' : '' : 'OUTSIDE FILTER · '}${row.value}</span>
        </label>`;
  const groupHtml = (rows, heading) => {
    if (!rows.length) return '';
    const grouped = new Map();
    rows.forEach(row => {
      if (!grouped.has(row.name)) grouped.set(row.name, []);
      grouped.get(row.name).push(row);
    });
    return `<section class="steam-export-match-section"><h3 class="steam-export-section-title">${heading}</h3><div class="steam-export-character-groups">${[...grouped.entries()].map(([name, characterRows]) => `
      <section class="steam-export-character-group">
        <h3>${escapeHtml(name)}<span>${characterRows.length} streak${characterRows.length === 1 ? '' : 's'}</span></h3>
        <div class="steam-export-character-streaks">${characterRows.map(rowHtml).join('')}</div>
      </section>`).join('')}</div></section>`;
  };
  const ordered = steamExportOrderedRows(steamExportRows, matchingIds);
  const matched = ordered.filter(row => matchingIds.has(row.id));
  const unmatched = ordered.filter(row => !matchingIds.has(row.id));
  list.innerHTML = (matched.length ? groupHtml(matched, 'MATCHING FILTERS') : '<p class="steam-export-empty">No streaks match the current filters.</p>') + groupHtml(unmatched, 'OUTSIDE FILTERS');
  list.querySelectorAll('input[data-export-id]').forEach(input => {
    input.addEventListener('change', () => {
      if (input.checked) steamExportSelected.add(input.dataset.exportId);else steamExportSelected.delete(input.dataset.exportId);
      updateSteamExportPreview(matchingIds);
    });
  });
  updateSteamExportPreview(matchingIds);
}
function updateSteamExportPreview(matchingIds) {
  const text = steamExportText(matchingIds);
  document.getElementById('steam-export-preview').value = text;
  document.getElementById('steam-export-count').textContent = `${steamExportSelected.size} selected`;
  document.getElementById('steam-export-feedback').textContent = '';
}
function openSteamExport(filtered = false) {
  if (!cachedCharacters) return;
  steamExportRows = buildSteamExportRows(cachedCharacters);
  const visibleCharacters = filtered ? filterCharacters(cachedCharacters)
    .filter(character => !character.play && character.type !== 'playthrough') : [];
  const visibleGroups = new Set(visibleCharacters.flatMap(character => character.groups.map(group => group.id)));
  if (filtered && statusFilter === 'finished') {
    const represented = new Set(steamExportRows.filter(row => !row.active).map(row => row.seriesId));
    for (const character of visibleCharacters) {
      for (const group of character.groups) {
        if (represented.has(group.id) || group.finishedScore === undefined) continue;
        steamExportRows.push({ id: 'finished-' + group.id, seriesId: group.id, order: steamExportRows.length,
          name: character.name, category: group.category, value: group.finishedScore, active: false, tags: group.tags });
      }
    }
  }
  steamExportSelected = new Set(steamExportRows.filter(row => !filtered || (
    visibleGroups.has(row.seriesId) && (statusFilter === 'all' || row.active === (statusFilter === 'active')) &&
    (statusFilter === 'all' || row.value >= minimumScore)
  )).map(row => row.id));
  document.querySelectorAll('.steam-export-role-filter input').forEach(input => {
    input.checked = true;
  });
  document.getElementById('steam-export-min').value = '';
  document.getElementById('steam-export-max').value = '';
  document.getElementById('steam-export-search').value = '';
  document.getElementById('steam-export-sort').value = 'profile';
  document.getElementById('steam-export-format').value = 'profile';
  document.querySelectorAll('.steam-export-status-filter input').forEach(input => {
    input.checked = true;
  });
  const characterOptions = document.getElementById('steam-export-character-options');
  const names = [...new Set(steamExportRows.map(row => row.name))].sort((a, b) => a.localeCompare(b));
  characterOptions.innerHTML = names.map(name => `<label><input type="checkbox" value="${escapeHtml(name)}" checked><span class="steam-character-name">${escapeHtml(name)}</span></label>`).join('');
  document.getElementById('steam-export-character-summary').textContent = 'All characters';
  document.querySelector('.steam-export-character-picker').open = false;
  updateSteamExport();
  document.getElementById('steam-export-dialog').showModal();
}
function renderWinconBlock(group, character, showRoles = false) {
  const { id, category, record, current, attemptCount, hasHistory } = group;
  const role = typeFromTags(group.tags);
  const title = escapeHtml(category);
  const context = escapeHtml(character + ' · ' + category);
  const roles = group.tags.map(tag => TAG_LABELS[tag]).filter(Boolean).join(' / ');
  const score = (label, value, className) =>
    `<span class="streak-score ${className}"><span class="streak-score-label">${label}</span> <strong>${value}</strong></span>`;
  return `
    <section class="streak-series streak-series--${role}" id="series-${id}" tabindex="-1"${linkedResultId === 'series-' + id ? ' data-highlighted' : ''}>
      <div class="streak-series-head">
        <div class="streak-series-name">
          <h5 title="${title}"><a href="${escapeHtml(detailURL('series-' + id).href)}">${title}</a></h5>
          ${showRoles ? `<span class="streak-series-role" title="${escapeHtml(roles)}">${escapeHtml(roles)}</span>` : ''}
        </div>
        <div class="streak-scores">
          ${current ? score('Active', current.value, 'is-current') : ''}
          ${score('<abbr title="Personal best">PB</abbr>', record.value, 'is-record')}
        </div>
        <div class="streak-series-actions">
          <button type="button" class="streak-series-icon copy-series" data-series-action="copy" aria-label="Copy link to ${context}" title="Copy streak link">⧉</button>
          <button type="button" class="streak-action streak-series-icon" data-series-action="rules" popovertarget="streak-rules-popover" aria-expanded="false" aria-controls="streak-rules-popover" aria-label="Rules for ${context}" title="Win condition rules"><span aria-hidden="true">?</span></button>
        </div>
      </div>
      ${hasHistory ? `
        <button type="button" class="streak-action streak-attempt-toggle" data-series-action="attempts" popovertarget="streak-rules-popover" aria-expanded="false" aria-controls="streak-rules-popover">
          <span class="streak-attempt-label">Attempts</span>
          <span class="streak-attempt-number">${attemptCount}</span>
          <span class="streak-attempt-chevron" aria-hidden="true"></span>
        </button>` : ''}
    </section>`;
}
let seriesTrigger = null;
function positionSeriesPanel() {
  const panel = document.getElementById('streak-rules-popover');
  if (!panel.matches(':popover-open') || !seriesTrigger) return;
  if (!seriesTrigger.isConnected) {
    panel.hidePopover();
    return;
  }
  const edge = 12;
  const gap = 7;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const anchor = seriesTrigger.getBoundingClientRect();
  if (anchor.bottom <= 0 || anchor.top >= viewportHeight) {
    panel.hidePopover();
    return;
  }
  const below = Math.max(0, viewportHeight - anchor.bottom - gap - edge);
  const above = Math.max(0, anchor.top - gap - edge);
  const openAbove = below < panel.scrollHeight && above > below;
  panel.style.maxHeight = Math.max(0, openAbove ? above : below) + 'px';
  const { width, height } = panel.getBoundingClientRect();
  panel.style.left = Math.max(edge, Math.min(anchor.right - width, viewportWidth - width - edge)) + 'px';
  panel.style.top = (openAbove ? anchor.top - gap - height : anchor.bottom + gap) + 'px';
}
function renderAttemptHistory(container, group) {
  const { dated, attempts, record } = group;
  const shownAttempts = attempts.slice(0, 5);
  container.innerHTML = `<p>${dated ? 'Newest first' : 'Highest score first'}</p>
          <ol>${shownAttempts.map(attempt => `
            <li>
              <strong>${attempt.value}</strong>
              <div class="streak-attempt-state">
                <span class="${attempt.active ? 'is-current' : ''}">${attempt.active ? 'Active' : 'Finished'}</span>
                ${attempt.value === record.value ? '<span class="is-record">PB</span>' : ''}
              </div>
              ${attempt.date ? `<time datetime="${escapeHtml(attempt.date)}">${escapeHtml(attempt.date)}</time>` : ''}
            </li>`).join('')}</ol>`;
  if (attempts.length <= 5) return;
  const more = document.createElement('button');
  more.type = 'button';
  more.textContent = 'Show all ' + attempts.length + ' attempts →';
  more.addEventListener('click', () => {
    const target = document.getElementById('series-' + group.id);
    container.closest('[popover]').hidePopover();
    if (target) openDetail(target);
  });
  container.append(more);
}

function showSeriesPanel(group, button, character) {
  const panel = document.getElementById('streak-rules-popover');
  if (seriesTrigger === button && panel.matches(':popover-open')) {
    panel.hidePopover();
    return;
  }
  seriesTrigger?.setAttribute('aria-expanded', 'false');
  seriesTrigger = button;
  button.setAttribute('aria-expanded', 'true');
  const historyView = button.dataset.seriesAction === 'attempts';
  document.getElementById('streak-rules-title').textContent = historyView
    ? character + ' · ' + group.category : group.category;
  const contents = document.getElementById('streak-rules-content');
  const history = document.getElementById('attempt-history');
  panel.classList.toggle('rules-preview', !historyView);
  document.getElementById('preview-icon').hidden = historyView;
  document.getElementById('view-wincon').hidden = true;
  contents.hidden = historyView;
  history.hidden = !historyView;
  contents.replaceChildren();
  history.replaceChildren();
  if (historyView) renderAttemptHistory(history, group);
  else renderRules(contents, group);
  if (!panel.matches(':popover-open')) panel.showPopover({ source: button });
  panel.scrollTop = 0;
  positionSeriesPanel();
  if (panel.matches(':popover-open')) panel.focus({ preventScroll: true });
}

let copyToastTimer;
function copyWithSelection(text) {
  const previousFocus = document.activeElement;
  const input = document.createElement('textarea');
  input.className = 'streak-copy-buffer';
  input.value = text;
  input.readOnly = true;
  input.tabIndex = -1;
  document.body.append(input);
  try {
    input.focus({ preventScroll: true });
    input.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    input.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}
async function copyStreakAddress(url) {
  let copied = true;
  try {
    await navigator.clipboard.writeText(url.href);
  } catch {
    copied = copyWithSelection(url.href);
  }
  const toast = document.getElementById('streak-action-status');
  window.clearTimeout(copyToastTimer);
  toast.replaceChildren(copied ? 'Copied' : 'Could not copy link');
  copyToastTimer = window.setTimeout(() => toast.replaceChildren(), 1600);
}

function handleSeriesAction(event, character, groups) {
  const button = event.target.closest('[data-series-action]');
  if (!button) return;
  const block = button.closest('.streak-series');
  const id = block.id.slice('series-'.length);
  const group = groups.find(item => item.id === id);
  if (!group) return;
  switch (button.dataset.seriesAction) {
    case 'copy':
      copyStreakAddress(detailURL(block.id));
      break;
    case 'rules':
      event.preventDefault();
      showSeriesPanel(group, button, character);
      break;
    case 'attempts':
      event.preventDefault();
      showSeriesPanel(group, button, character);
      break;
  }
}
function setDrawerOpen(panel, open) {
  const previous = drawerAnimations.get(panel);
  if (previous) previous.cancel();
  if (open) panel.removeAttribute('hidden');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || typeof panel.animate !== 'function') {
    panel.hidden = !open;
    panel.style.transformOrigin = '';
    panel.style.overflow = '';
    drawerAnimations.delete(panel);
    return;
  }
  panel.style.transformOrigin = 'top center';
  panel.style.overflow = 'hidden';
  const animation = panel.animate([{
    transform: open ? 'scaleY(0.96)' : 'scaleY(1)',
    opacity: open ? 0 : 1
  }, {
    transform: open ? 'scaleY(1)' : 'scaleY(0.96)',
    opacity: open ? 1 : 0
  }], {
    duration: 170,
    easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)'
  });
  drawerAnimations.set(panel, animation);
  animation.onfinish = () => {
    if (drawerAnimations.get(panel) !== animation) return;
    panel.style.transformOrigin = '';
    panel.style.overflow = '';
    if (!open) panel.setAttribute('hidden', '');
    drawerAnimations.delete(panel);
  };
}
function parsePlayDate(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  let m = s.match(/^(\d{1,2})[./-](\d{1,2})(?:[./-](\d{2,4}))?$/);
  if (m) {
    let d = parseInt(m[1], 10),
      mo = parseInt(m[2], 10) - 1,
      y = m[3] ? parseInt(m[3], 10) : null;
    if (y === null) y = new Date().getFullYear();else if (y < 100) y += 2000;
    const dt = new Date(y, mo, d);
    return isNaN(dt.getTime()) ? null : dt;
  }
  m = s.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})$/);
  if (m) {
    const dt = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
    return isNaN(dt.getTime()) ? null : dt;
  }
  const t = Date.parse(s);
  return isNaN(t) ? null : new Date(t);
}
function formatTimeAgo(date) {
  if (!date) return '';
  const now = new Date();
  const ms = now.getTime() - date.getTime();
  if (ms < 0) return 'in the future';
  const days = Math.floor(ms / 86400000);
  if (days === 0) return 'today';
  if (days === 1) return '1 day ago';
  if (days < 7) return days + ' days ago';
  const weeks = Math.floor(days / 7);
  if (days < 30) {
    if (weeks === 1) return '1 week ago';
    return weeks + ' weeks ago';
  }
  const months = Math.floor(days / 30.44);
  if (days < 365) {
    if (months <= 1) return '1 month ago';
    return months + ' months ago';
  }
  const years = Math.floor(days / 365.25);
  if (years === 1) return '1 year ago';
  return years + ' years ago';
}
function renderPlayCard(p, index) {
  const play = p.play || {};
  const details = play.details || [];
  const hasDetails = details.length > 0;
  const id = 'play-notes-' + index;
  const isSurv = play.playType === 'survivor';
  const total = play.games || 0;
  const wins = isSurv ? play.escapes || 0 : (play.k4 || 0) + (play.k3 || 0);
  const winPct = total ? Math.round(wins / total * 100) : 0;
  const k4Pct = total ? Math.round((play.k4 || 0) / total * 100) : 0;
  const escPct = total ? Math.round((play.escapes || 0) / total * 100) : 0;
  const chips = [];
  const addChip = (count, cls, label) => {
    if (!count) return;
    chips.push(`<span class="play-chip ${cls}"><b>${count}</b><span>${label}</span></span>`);
  };
  if (isSurv) {
    addChip(play.escapes, 'c4', 'escape');
    addChip(play.deaths, 'c0', 'death');
  } else {
    addChip(play.k4, 'c4', '4k');
    addChip(play.k3, 'c3', '3k');
    addChip(play.k2, 'c2', '2k');
    addChip(play.k1, 'c1', '1k');
    addChip(play.k0, 'c0', '0k');
  }
  let detailHtml = '';
  if (hasDetails) {
    detailHtml = `
      <div class="play-details" id="${id}" hidden>
        <ul class="play-notes">
          ${details.map(({ value, caption }) => `
            <li class="play-note-item">
              ${value ? `<span class="play-note-date">${escapeHtml(value)}</span>` : ''}
              <span class="play-note-text">${escapeHtml(caption)}</span>
            </li>`).join('')}
        </ul>
      </div>`;
  }
  const card = document.createElement('article');
  card.className = 'play-card' + (play.playType === 'survivor' ? ' is-survivor' : play.playType === 'session' ? ' is-session' : ' is-challenge');
  card.innerHTML = `
    <div class="play-top">
      <div class="play-type-badge">${play.playType === 'survivor' ? 'SESSION-SURVIVOR' : play.playType === 'session' ? 'SESSION-KILLER' : 'CHALLENGE'}</div>
      ${play.note || play.noteDate ? `<div class="play-patch">${play.note ? `<span class="play-patch-note">${escapeHtml(play.note)}</span>` : ''}${(() => {
    const ago = formatTimeAgo(parsePlayDate(play.noteDate));
    return ago ? `<span class="play-patch-ago">${escapeHtml(ago)}</span>` : play.noteDate ? `<span class="play-patch-ago">${escapeHtml(play.noteDate)}</span>` : '';
  })()}</div>` : ''}
    </div>
    <h4 class="play-title">${escapeHtml(p.name)}</h4>
    <div class="play-score-row">
      <div class="play-score">
        <span class="play-score-num">${wins}</span><span class="play-score-sep">/</span><span class="play-score-den">${total || '-'}</span>
        <span class="play-score-lab">${isSurv ? 'escapes' : 'wins'}</span>
      </div>
      <div class="play-score-sub">
        ${total ? `<div><b>${isSurv ? escPct : winPct}%</b> ${isSurv ? 'escape rate' : 'win rate'}</div>` : ''}
        ${!isSurv && total ? `<div><b>${k4Pct}%</b> 4k rate</div>` : ''}
      </div>
    </div>
    ${total ? `<div class="play-bar"><div class="play-bar-fill" style="width:${winPct}%"></div></div>` : ''}
    <div class="play-chips">${chips.join('')}</div>
    ${hasDetails ? `
      <div class="play-drawer wc-drawer">
        <button type="button" class="play-expand wc-history-toggle" aria-expanded="false" aria-label="Show notes" aria-controls="${id}" data-play-expand="${id}">
          <span class="wc-drawer-grip" aria-hidden="true"></span>
          <span class="wc-toggle-chevron left" aria-hidden="true"></span>
          <span class="wc-expand-label">Notes</span>
          <span class="wc-expand-count">${details.length}</span>
          <span class="wc-toggle-chevron" aria-hidden="true"></span>
        </button>
        ${detailHtml}
      </div>` : ''}
  `;
  return card;
}
function bindPlayExpanders(root) {
  root.querySelectorAll('[data-play-expand]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-play-expand');
      const panel = document.getElementById(id);
      if (!panel) return;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      setDrawerOpen(panel, open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-label', open ? 'Hide notes' : 'Show notes');
      const label = btn.querySelector('.wc-expand-label');
      if (label) label.textContent = open ? 'Hide notes' : 'Notes';
      const count = btn.querySelector('.wc-expand-count');
      if (count) count.hidden = open;
    });
  });
}
function selectView(view) {
  streakView = view === 'playthroughs' ? view : 'streaks';
  galleryButton.hidden = streakView !== 'streaks';
  if (galleryButton.hidden) setLayout(false);
  document.querySelectorAll('[data-streak-view]').forEach(button => {
    if (button.dataset.streakView === streakView) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  const controls = document.querySelector('.streak-controls');
  const profilesOnly = streakView === 'playthroughs' || !hasConfiguredSources;
  controls.classList.toggle('streak-controls-profile-only', profilesOnly);
  controls.hidden = profilesOnly && STREAKI_PROFILES.length < 2;
  document.querySelector('.results-heading .section-title').textContent = streakView === 'streaks' ? 'Results' : 'Playthroughs';

  document.getElementById('filter-summary').hidden = streakView !== 'streaks';
  document.getElementById('streak-play-type').closest('label').hidden = streakView !== 'playthroughs';
}
function detailFromAddress(url) {
  const hash = new URLSearchParams(url.hash.slice(1));
  const params = hash.has('s') || hash.has('c') ? hash : url.searchParams;
  for (const [param, prefix] of [['s', 'series-'], ['c', 'character-']]) {
    const id = params.get(param);
    if (id && /^[a-z0-9-]{1,40}$/.test(id)) return prefix + id;
  }
  return '';
}

function loadCatalogAddress() {
  const url = new URL(location.href);
  linkedResultId = detailFromAddress(url);
  const filters = linkedResultId ? new URLSearchParams() : url.searchParams;
  const roles = filters.get('r');
  ['K', 'S', 'O'].forEach(tag => { enabledTags[tag] = roles === null || roles.includes(tag); });
  searchQuery = filters.get('q') || '';
  minimumScore = validCount(filters.get('min')) ?? 0;
  multipleAttemptsOnly = filters.get('h') === '1';
  const status = filters.get('status');
  statusFilter = ['active', 'finished'].includes(status) ? status : 'all';
  const sort = filters.get('sort');
  sortMode = ['best-asc', 'name', 'attempts', 'current'].includes(sort) ? sort : 'best-desc';
  selectedWincons = new Set(filters.getAll('w').map(canonicalWincon));
  const type = filters.get('type');
  const playType = document.getElementById('streak-play-type');
  playType.value = ['challenge', 'session', 'survivor'].includes(type) ? type : 'all';
  document.getElementById('streak-search').value = searchQuery;
  document.getElementById('streak-min-score').value = minimumScore || '';
  document.getElementById('streak-status').value = statusFilter;
  document.getElementById('streak-sort').value = sortMode;
  renderSelectedWincons();
  selectView(linkedResultId ? 'streaks' : filters.get('view'));
}
function catalogAddress() {
  const url = new URL(STREAKI_CONFIG.page, STREAKS_PUBLIC_URL);
  const params = url.searchParams;
  if (streakView !== 'streaks') params.set('view', streakView);
  if (streakView === 'playthroughs') {
    const type = document.getElementById('streak-play-type').value;
    if (type !== 'all') params.set('type', type);
  }
  if (streakView === 'streaks') {
    const roles = ['K', 'S', 'O'].filter(tag => enabledTags[tag]).join('');
    if (roles !== 'KSO') params.set('r', roles);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (minimumScore) params.set('min', minimumScore);
    if (multipleAttemptsOnly) params.set('h', '1');
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (sortMode !== 'best-desc') params.set('sort', sortMode);
    [...selectedWincons].sort().forEach(wincon => params.append('w', wincon));
  }
  return url;
}
let returnPoint = null;
let detailKey = '';
let fromBoard = false;
history.scrollRestoration = 'manual';

function detailURL(id) {
  const url = new URL(location.href);
  url.hash = '';
  url.search = '';
  const key = id.replace('character-', 'c=').replace('series-', 's=');
  if (url.protocol === 'file:') url.hash = key;
  else url.search = key;
  return url;
}

function switchToCharacter(card) {
  linkedResultId = card.id;
  history.replaceState(fromBoard ? {streakDetail:card.id} : null, '', detailURL(card.id));
  revealLinkedResult(true);
}

function openDetail(target) {
  const id = target.id;
  returnPoint = { id, top: target.getBoundingClientRect().top };
  fromBoard = true;
  history.pushState({streakDetail:id}, '', detailURL(id));
  linkedResultId = id;
  revealLinkedResult(true);
}

function showBoard() {
  const point = returnPoint || {id:detailKey};
  detail.hidden = true;
  detail.replaceChildren();
  document.body.classList.remove('in-detail');
  linkedResultId = detailKey = '';
  fromBoard = false;
  sizeGallery();
  const target = document.getElementById(point.id);
  if (!target) return;
  target.focus({preventScroll:true});
  if (point.top == null || point.top >= innerHeight || point.top + target.offsetHeight <= 0)
    target.scrollIntoView({block:'center'});
  else window.scrollBy(0, target.getBoundingClientRect().top - point.top);
}

function leaveDetail() {
  if (fromBoard && history.state?.streakDetail === detailKey) {
    history.back();
  } else {
    const url = new URL(location.href);
    url.hash = '';
    url.searchParams.delete('s');
    url.searchParams.delete('c');
    history.replaceState(null, '', url);
    showBoard();
  }
}

function syncAddress() {
  const key = detailFromAddress(new URL(location.href));
  if (key === detailKey) return;
  if (history.state?.streakDetail === key && document.getElementById(key)) {
    fromBoard = true;
    linkedResultId = key;
    revealLinkedResult(true);
    return;
  }
  if (!key && detailKey) {
    showBoard();
    return;
  }
  loadCatalogAddress();
  renderCharacters();
  revealLinkedResult(!!cachedCharacters || !hasConfiguredSources);
}
window.addEventListener('popstate', syncAddress);
window.addEventListener('hashchange', syncAddress);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && detailKey && !event.defaultPrevented &&
      !document.querySelector('dialog[open], :popover-open, .nav-open')) leaveDetail();
});

function revealLinkedResult(announceMissing = false) {
  const notice = document.getElementById('streak-link-notice');
  notice.hidden = true;
  if (!linkedResultId) return;
  const target = document.getElementById(linkedResultId);
  const card = target?.closest('.card');
  const character = cachedCharacters?.find(c => 'character-' + streakLinkId(normSafe(c.name)) === card?.id);
  if (!character) {
    if (announceMissing) {
      if (detailKey) showBoard();
      notice.textContent = 'This streak could not be found. Browse the available results below.';
      notice.hidden = false;
    }
    return;
  }
  const groups = target === card ? character.groups : character.groups.filter(g => 'series-' + g.id === target.id);
  const fresh = detailKey !== linkedResultId;
  const expanded = !fresh && detail.querySelector('.other-wincons')?.open;
  const others = target === card ? [] : character.groups.filter(group => !groups.includes(group));
  detailKey = linkedResultId;
  if (fresh && !fromBoard) returnPoint = {id:detailKey};
  const best = Math.max(...groups.map(g => g.best));
  const attempts = groups.reduce((sum,g) => sum + g.attemptCount, 0);
  function renderRun(group, scale) {
    const available = hasGuide(group);
    const bars = group.attempts.map(a => `<li>
      <span class="${a.active ? 'is-current' : ''}">${a.active ? 'Active' : 'Finished'}</span>
      <i style="--width:${100 * a.value / Math.max(1,scale)}%"></i>
      <strong>${a.value}</strong>
      ${a.date ? `<time>${escapeHtml(a.date)}</time>` : ''}
    </li>`).join('');
    return `<article class="run">
      <h3>${available
        ? `<button class="guide-link" type="button" aria-haspopup="dialog" data-guide="${group.id}">${escapeHtml(group.category)}</button>`
        : escapeHtml(group.category)}</h3>
      <div class="run-scores"><span>PB <b>${group.best}</b></span>
      ${group.current ? `<span class="is-current">Active <b>${group.current.value}</b></span>` : ''}</div>
      ${available ? `<div class="run-rules">
        <p>${escapeHtml(winconPreview(group))}</p>
        <button class="run-guide" type="button" aria-haspopup="dialog" data-guide="${group.id}">
          View full rules <span aria-hidden="true">→</span>
        </button>
      </div>` : ''}
      <h4>Attempts · ${group.attemptCount}</h4>
      <ol>${bars}</ol></article>`;
  }
  const rows = groups.map(group => renderRun(group, best)).join('');
  const allBest = Math.max(...character.groups.map(group => group.best));
  const more = others.length ? `
    <details class="other-wincons" ${expanded ? 'open' : ''}>
      <summary>
        <span class="show-all">Show all win conditions</span>
        <span class="show-one">Show selected only</span>
        <span class="other-count">${character.groups.length} total</span>
      </summary>
      <div class="run-list">${others.map(group => renderRun(group, allBest)).join('')}</div>
    </details>` : '';
  detail.innerHTML = `<div class="detail-tools">
    <button class="leave-detail" type="button">← Back to ${document.body.dataset.layout.toLowerCase()}</button>
    <div class="detail-actions">
      ${others.length ? '<button type="button" class="view-character">Full character view</button>' : ''}
      <button class="copy-detail" type="button">Copy link</button>
    </div></div>
    <div class="detail-hero${teamEmblemClass(character.image)}"><img src="${escapeHtml(character.image || PLACEHOLDER_IMG)}" alt="">
    <div><p class="subtitle">Dead by Daylight</p><h2>${escapeHtml(character.name)}</h2>
    <p>${groups.length} ${groups.length === 1 ? 'win condition' : 'win conditions'} · ${attempts} ${attempts === 1 ? 'attempt' : 'attempts'}</p></div>
    <div class="detail-best">Best<strong>${best}</strong></div></div>
    <div class="run-list">${rows}</div>${more}`;
  detail.querySelector('.view-character')?.addEventListener('click', () => switchToCharacter(card));
  const disclosure = detail.querySelector('.other-wincons');
  if (disclosure) {
    const summary = detail.querySelector('.detail-hero p:last-child');
    const initialSummary = summary.textContent;
    const total = character.groups.reduce((sum, group) => sum + group.attemptCount, 0);
    const bars = detail.querySelectorAll(':scope > .run-list .run li i');
    const updateSummary = () => {
      summary.textContent = disclosure.open
        ? `${character.groups.length} win conditions · ${total} attempts`
        : initialSummary;
      const maximum = disclosure.open ? allBest : best;
      detail.querySelector('.detail-best strong').textContent = maximum;
      bars.forEach((bar, index) => {
        bar.style.setProperty('--width', 100 * groups[0].attempts[index].value / Math.max(1, maximum) + '%');
      });
    };
    disclosure.addEventListener('toggle', updateSummary);
    updateSummary();
  }
  for (const button of detail.querySelectorAll('[data-guide]')) {
    button.addEventListener('click', () => openGuide(character.groups.find(g => g.id === button.dataset.guide)));
  }
  const back = detail.querySelector('.leave-detail');
  back.addEventListener('click', leaveDetail);
  detail.querySelector('.copy-detail').addEventListener('click', () => copyStreakAddress(detailURL(detailKey)));
  document.body.classList.add('in-detail');
  detail.hidden = false;
  if (fresh) {
    window.scrollTo(0,0);
    back.focus({preventScroll:true});
  }
}


function renderDefault(characters) {
  const results = document.getElementById('streak-grid');
  
  const rules = document.getElementById('streak-rules-popover');
  if (rules.matches(':popover-open')) rules.hidePopover();
  cardSizes.disconnect();
  results.replaceChildren();
  const play = streakView === 'playthroughs';
  if (!characters.length) {
    const hasData = cachedCharacters.length > 0;
    const canClear = hasData && !play;
    results.innerHTML = `
      <div class="streak-empty-state">
        <h3>${hasData ? 'No matching results' : play ? 'No playthroughs available' : 'No streaks available'}</h3>
        <p>${hasData ? (play ? 'Choose another playthrough type.' : 'Try a different search or clear your filters.') : 'Refresh the page data to check for updates.'}</p>
        <button class="streak-empty-clear" type="button">${canClear || hasData ? 'Clear filters' : 'Refresh data'}</button>
      </div>`;
    results.querySelector('.streak-empty-clear').addEventListener('click', () => {
      if (canClear) {
        clearFilters();
      } else if (hasData && play) {
        const type = document.getElementById('streak-play-type');
        type.value = 'all';
        type.focus();
        renderCharacters();
      } else {
        if (streakView !== 'streaks') selectView('streaks');
        document.querySelector('header .refresh-btn').focus();
        refreshData();
      }
    });
    return;
  }
  const renderStreakCard = (c, index) => {
    const card = document.createElement('article');
    const groups = c.groups || [];
    const type = typeFromTags(c.tags);
    const characterId = streakLinkId(normSafe(c.name));
    card.id = 'character-' + characterId;
    card.tabIndex = -1;
    if (linkedResultId === card.id) card.setAttribute('data-highlighted', '');
    card.className = 'card' + typeClass(type) + teamEmblemClass(c.image);
    card.classList.toggle('wide', groups.length >= 4);
    card.classList.toggle('full-width', groups.length >= 9);
    const showRoles = c.tags.length > 1;
    const body = groups.map(group => renderWinconBlock(group, c.name, showRoles)).join('');
    card.innerHTML = `
      <button type="button" class="streak-action streak-series-icon streak-card-copy" data-character-link aria-label="Copy link to ${escapeHtml(c.name)}" title="Copy character link">
        <span class="streak-link-icon" aria-hidden="true">⧉</span>
      </button>
      <div class="card-top"><span class="rank">${String(index+1).padStart(2,"0")}</span>
        <div class="portrait">
          <img src="${escapeHtml(c.image || PLACEHOLDER_IMG)}" alt="" loading="lazy" decoding="async">
        </div>
        <div class="card-info">
          <h4 class="killer-name">${escapeHtml(c.name)}</h4>
          <div class="card-tags">${tagsHtml(c.tags || [])}</div>
        </div>
        <div class="best-badge">
          <div class="best-label">Best</div>
          <div class="best-value">${c.best}</div>
        </div>
      </div>
      <div class="streaks-list">${body}</div>
    `;
    const top = card.querySelector('.card-top');
    top.tabIndex = 0;
    top.setAttribute('role','link');
    top.setAttribute('aria-label','View ' + c.name + ' streaks');
    card.querySelector('[data-character-link]').addEventListener('click', () => copyStreakAddress(detailURL(card.id)));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target === top) openDetail(card);
    });
    card.addEventListener('click', event => {
      if (event.target.closest('button')) {
        handleSeriesAction(event, c.name, groups);
        return;
      }
      if (event.target.closest('.streak-attempts') || window.getSelection()?.toString()) return;
      const link = event.target.closest('a');
      if (link && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
      event.preventDefault();
      openDetail(event.target.closest('.streak-series') || card);
    });
    return card;
  };
  const appendSection = (title, cards, renderCard) => {
    if (!cards.length) return;
    const section = document.createElement('section');
    section.className = 'streak-results-section';
    const heading = document.createElement('h3');
    heading.textContent = title;
    heading.className = 'sr-only';
    const grid = document.createElement('div');
    grid.className = 'grid view-default';
    grid.append(...cards.map(renderCard));
    section.append(heading, grid);
    results.append(section);
  };
  appendSection(play ? 'Playthrough results' : 'Character results', characters, play ? renderPlayCard : renderStreakCard);
  bindPlayExpanders(results);
  if (!play) arrangeResults(results, characters);
}
function renderCharacters(characters) {

  if (characters) {
    cachedCharacters = characters.map(character => {
      const groups = groupStreaksByCategory(character.streaks, character.name);
      return { ...character, groups, best: groups[0]?.best ?? 0 };
    });
    updateStats(cachedCharacters);
    updateWinconOptions(cachedCharacters);
    document.getElementById('steam-copy-open').disabled = !cachedCharacters.some(c => c.type !== 'playthrough' && !c.play);
  }
  updateFilterButtons();
  if (!cachedCharacters) return;
  const isPlay = character => character.type === 'playthrough' && character.play;
  const catalog = cachedCharacters.filter(character => !isPlay(character));
  const playType = document.getElementById('streak-play-type').value;
  const visible = streakView === 'playthroughs'
    ? cachedCharacters.filter(character => isPlay(character) && (playType === 'all' || character.play.playType === playType))
    : filterCharacters(catalog);
  const focused = document.activeElement;
  const focusedSeries = focused.closest('.streak-series');
  const action = focused.dataset.seriesAction;
  const revealed = document.querySelector('#streak-grid [data-revealed]')?.id;
  updateFilterSummary(visible);
  document.getElementById('steam-copy-filtered').disabled = !visible.length;
  renderDefault(visible);
  if (revealed) document.getElementById(revealed)?.setAttribute('data-revealed', '');
  if (focusedSeries && action) {
    document.getElementById(focusedSeries.id)?.querySelector('[data-series-action="' + action + '"]')?.focus({ preventScroll: true });
  }
}
function toggleTag(tag) {
  enabledTags[tag] = !enabledTags[tag];
  renderCharacters();
}
function updateFilterButtons() {
  document.querySelectorAll('.tag-filter[data-tag]').forEach(btn => {
    btn.classList.toggle('active', !!enabledTags[btn.dataset.tag]);
    btn.setAttribute('aria-pressed', String(!!enabledTags[btn.dataset.tag]));
  });
  const historyFilter = document.getElementById('history-only-filter');
  if (historyFilter) {
    historyFilter.classList.toggle('active', multipleAttemptsOnly);
    historyFilter.setAttribute('aria-pressed', String(multipleAttemptsOnly));
  }
}
function toggleHistoryOnly() {
  multipleAttemptsOnly = !multipleAttemptsOnly;
  renderCharacters();
}
function setSearch(q) {
  searchQuery = q || '';
  renderCharacters();
}
function clearFilters() {
  enabledTags.K = true;
  enabledTags.S = true;
  enabledTags.O = true;
  statusFilter = 'all';
  document.getElementById('streak-status').value = statusFilter;
  multipleAttemptsOnly = false;
  minimumScore = 0;
  selectedWincons.clear();
  searchQuery = '';
  const search = document.getElementById('streak-search');
  const minScore = document.getElementById('streak-min-score');
  if (search) search.value = '';
  if (minScore) minScore.value = '';
  document.getElementById('wincon-filter-input').value = '';
  document.getElementById('wincon-filter-feedback').hidden = true;
  search?.focus();
  renderSelectedWincons();
  renderCharacters();
}
async function refreshData() {
  if (!hasConfiguredSources) return;
  const requestId = ++latestRefresh;
  refreshController?.abort();
  const controller = new AbortController();
  refreshController = controller;
  const grid = document.getElementById('streak-grid');
  const host = document.getElementById('source-reports');
  const button = document.querySelector('header .refresh-btn');
  const status = document.getElementById('refresh-status');
  button.textContent = 'Refreshing…';
  status.textContent = 'Refreshing streak data.';
  host.setAttribute('aria-busy', 'true');
  grid.setAttribute('aria-busy', 'true');
  if (!cachedCharacters) grid.innerHTML = '<p class="loading-msg" role="status">Loading streaks…</p>';
  try {
    const result = await loadCharactersFromSheet(controller.signal);
    if (requestId !== latestRefresh) return;
    renderSourceReports(result.reports);
    if (!result.snapshots.some(Boolean)) throw new Error('No data source could be reached.');
    sourceSnapshots = result.snapshots;
    writeStreakStorage(sourcesKey, sourceSnapshots);
    renderCharacters(charactersFromSnapshots(sourceSnapshots));
    revealLinkedResult(true);
    status.textContent = result.reports.some(report => report.status === 'error') ? 'Some sources could not be refreshed.' : 'Refresh finished.';
  } catch {
    if (requestId !== latestRefresh) return;
    const message = cachedCharacters ? 'Refresh failed. Showing the results already loaded on this page.' : 'Unable to load streaks. Use Refresh data to try again.';
    status.textContent = message;
    revealLinkedResult(true);
    if (!cachedCharacters) {
      grid.innerHTML = '<p class="error-msg" role="alert">' + message + '</p>';
    } else {
      const notice = document.createElement('p');
      notice.className = 'source-notice source-notice-error refresh-failed';
      notice.textContent = message;
      host.querySelector('.refresh-failed')?.remove();
      host.prepend(notice);
      host.hidden = false;
    }
  } finally {
    if (requestId === latestRefresh) {
      host.setAttribute('aria-busy', 'false');
      grid.setAttribute('aria-busy', 'false');
      button.textContent = 'Refresh data';
      refreshController = null;
    }
  }
}
document.addEventListener('DOMContentLoaded', async () => {
  const rules = document.getElementById('streak-rules-popover');
  rules.addEventListener('toggle', () => {
    if (rules.matches(':popover-open')) return;
    seriesTrigger?.setAttribute('aria-expanded', 'false');
    seriesTrigger = null;
  });
  rules.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    const button = seriesTrigger;
    rules.hidePopover();
    button?.focus();
  });
  window.addEventListener('resize', positionSeriesPanel);
  document.addEventListener('scroll', positionSeriesPanel, { capture: true, passive: true });

  const results = document.getElementById('streak-grid');
  loadCatalogAddress();

  if (!hasConfiguredSources) {
    document.querySelector('.streak-view-nav').hidden = true;
    revealLinkedResult(true);

    results.setAttribute('aria-busy', 'false');
    results.innerHTML = `
      <div class="streak-empty-state" role="status">
        <h3>Streak data is not configured yet</h3>
        <p>Results will appear when this profile’s spreadsheet is connected.</p>
        ${STREAKI_PROFILES.filter(profile => profile.SHEET_ID).map(profile =>
          `<a class="profile-return" href="${escapeHtml(profile.page)}">View ${escapeHtml(profile.PROFILE_LABEL)} streaks</a>`
        ).join('')}
      </div>`;
    return;
  }
  const copyLinks = document.getElementById('streak-show-copy-links');
  const copyLinksKey = 'dbd-streaks:show-copy-links';
  copyLinks.checked = readStreakStorage(copyLinksKey, false) === true;
  results.classList.toggle('show-copy-links', copyLinks.checked);
  copyLinks.addEventListener('change', () => {
    results.classList.toggle('show-copy-links', copyLinks.checked);
    writeStreakStorage(copyLinksKey, copyLinks.checked);
  });
  document.querySelectorAll('.tag-filter[data-tag]').forEach(btn => {
    btn.addEventListener('click', () => toggleTag(btn.dataset.tag));
  });
  document.getElementById('streak-status').addEventListener('change', event => {
    statusFilter = event.target.value;
    renderCharacters();
  });
  document.querySelectorAll('[data-streak-view]').forEach(button => button.addEventListener('click', () => {
    linkedResultId = '';
    selectView(button.dataset.streakView);
    const address = catalogAddress();
    if (location.protocol !== 'file:') history.replaceState(null, '', address.search || location.pathname);
    document.getElementById('streak-link-notice').hidden = true;
    renderCharacters();
  }));
  document.getElementById('streak-play-type').addEventListener('change', () => renderCharacters());
  const historyFilter = document.getElementById('history-only-filter');
  if (historyFilter) historyFilter.addEventListener('click', toggleHistoryOnly);
  const streakSort = document.getElementById('streak-sort');
  if (streakSort) streakSort.addEventListener('change', () => {
    sortMode = streakSort.value;
    renderCharacters();
  });
  const clearFiltersButton = document.getElementById('clear-filters');
  if (clearFiltersButton) clearFiltersButton.addEventListener('click', clearFilters);
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const updateBackToTop = () => {
      const visible = window.scrollY > 420;
      backToTop.classList.toggle('is-visible', visible);
      backToTop.setAttribute('aria-hidden', String(!visible));
      backToTop.tabIndex = visible ? 0 : -1;
    };
    window.addEventListener('scroll', updateBackToTop, {
      passive: true
    });
    updateBackToTop();
    backToTop.addEventListener('click', () => window.scrollTo({
      top: 0,
      behavior: 'smooth'
    }));
  }
  const minScoreFilter = document.getElementById('streak-min-score');
  if (minScoreFilter) minScoreFilter.addEventListener('input', () => {
    minimumScore = Math.max(0, Math.floor(Number(minScoreFilter.value) || 0));
    renderCharacters();
  });
  const winconFilterInput = document.getElementById('wincon-filter-input');
  const winconFilterAdd = document.getElementById('wincon-filter-add');
  if (winconFilterAdd) winconFilterAdd.addEventListener('click', addWinconFilter);
  if (winconFilterInput) winconFilterInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addWinconFilter();
    }
  });
  const selectedWinconContainer = document.getElementById('wincon-filter-selected');
  if (selectedWinconContainer) selectedWinconContainer.addEventListener('click', event => {
    const chip = event.target.closest('[data-remove-wincon]');
    if (!chip) return;
    selectedWincons.delete(chip.dataset.removeWincon);
    winconFilterInput.focus();
    closeWincon();
    renderSelectedWincons();
    renderCharacters();
  });
  const search = document.getElementById('streak-search');
  if (search) search.addEventListener('input', () => setSearch(search.value));
  const exportDialog = document.getElementById('steam-export-dialog');
  document.getElementById('steam-copy-open').addEventListener('click', () => openSteamExport());
  document.getElementById('steam-copy-filtered').addEventListener('click', () => openSteamExport(true));
  document.querySelector('.steam-export-close').addEventListener('click', () => exportDialog.close());
  ['steam-export-min', 'steam-export-max', 'steam-export-search'].forEach(id => {
    const control = document.getElementById(id);
    control.addEventListener('input', selectFilteredSteamRows);
    control.addEventListener('change', selectFilteredSteamRows);
  });
  document.querySelectorAll('.steam-export-role-filter input, .steam-export-status-filter input').forEach(input => {
    input.addEventListener('change', selectFilteredSteamRows);
  });
  document.getElementById('steam-export-character-options').addEventListener('change', event => {
    if (!event.target.matches('input[type="checkbox"]')) return;
    const checked = document.querySelectorAll('.steam-export-character-options input:checked').length;
    const total = document.querySelectorAll('.steam-export-character-options input').length;
    document.getElementById('steam-export-character-summary').textContent = checked === total ? 'All characters' : `${checked} of ${total} selected`;
    selectFilteredSteamRows();
  });
  ['steam-export-sort', 'steam-export-format'].forEach(id => {
    document.getElementById(id).addEventListener('change', updateSteamExport);
  });
  document.getElementById('steam-export-select-visible').addEventListener('click', selectFilteredSteamRows);
  document.getElementById('steam-export-clear').addEventListener('click', () => {
    steamExportSelected.clear();
    updateSteamExport();
  });
  document.getElementById('steam-export-copy').addEventListener('click', async () => {
    const text = steamExportText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      document.getElementById('steam-export-feedback').textContent = 'Copied - ready to paste into Steam.';
    } catch (_) {
      const preview = document.getElementById('steam-export-preview');
      preview.focus();
      preview.select();
      document.getElementById('steam-export-feedback').textContent = 'Select and copy the preview text.';
    }
  });
  exportDialog.addEventListener('click', event => {
    if (event.target === exportDialog) exportDialog.close();
  });
  PORTRAIT_MAP = { ...STREAKI_CONFIG.CUSTOM_PORTRAITS };
  const refreshButton = document.querySelector('header .refresh-btn');
  try {
    PORTRAIT_MAP = { ...(location.protocol === 'file:' ? localPortraits : await SharedCatalog.portraitMap()), ...PORTRAIT_MAP };
  } catch (error) {
    const notice = document.createElement('p');
    notice.className = 'source-notice source-notice-warning';
    notice.textContent = 'The portrait catalog is unavailable. Scores still load.';
    document.querySelector('main').prepend(notice);
  }
  if (sourceSnapshots.some(Boolean)) {
    renderCharacters(charactersFromSnapshots(sourceSnapshots));
    revealLinkedResult();
  }
  refreshButton.disabled = false;
  refreshButton.addEventListener('click', refreshData);
  refreshData();
});

