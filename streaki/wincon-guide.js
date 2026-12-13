const guide = document.getElementById('wincon-guide');
function setGuideIcon(image, icon) {
  const base = '../SharedFiles/images/wincons/';
  image.onerror = () => {
    image.onerror = null;
    image.src = base + 'rules.png';
  };
  image.src = base + encodeURIComponent(icon || 'rules') + '.png';
}

function guideSections({rules}, includeCore = true) {
  const lines = value => (Array.isArray(value) ? value : (value || '').split(/\r?\n/)).filter(line => line.trim());
  const sections = [...(rules.sections || [])];
  if (!includeCore && rules.coreSectionCount) sections.splice(-rules.coreSectionCount);
  if (!rules.sections && lines(rules.description).length) {
    sections.push({icon:'rules', title:'Win condition', lines:lines(rules.description)});
  }
  const exceptions = lines(rules.exceptions);
  if (exceptions.length) sections.push({icon:'rules', title:'Exceptions and restrictions', lines:exceptions});
  return sections;
}

function hasGuide(group) {
  return guideSections(group).length > 0;
}

function winconPreview(group) {
  if (group.rules.preview) return group.rules.preview;
  const text = guideSections(group).flatMap(section => section.lines)
    .filter(Boolean).slice(0, 2).join(' ');
  return text || 'Rules for this win condition have not been added yet.';
}

function renderRules(contents, group) {
  const term = document.createElement('dt');
  term.textContent = 'Win condition';
  const definition = document.createElement('dd');
  definition.textContent = winconPreview(group);
  contents.append(term, definition);
  const action = document.getElementById('view-wincon');
  action.hidden = !hasGuide(group);
  action.onclick = () => openGuide(group);
  setGuideIcon(document.getElementById('preview-icon'), group.rules.icon);
}

function openGuide(group, push = true) {
  const panel = document.getElementById('streak-rules-popover');
  if (panel.matches(':popover-open')) {
    panel.hidePopover();
    seriesTrigger?.focus({preventScroll:true});
  }
  if (push) history.pushState({...history.state, winconGuide:group.id}, '');
  setGuideIcon(guide.querySelector('.detail-hero img'), group.rules.icon);
  const title = guide.querySelector('h2');
  title.textContent = group.category;
  if (group.rules.core) title.append(makeCoreBadge());
  guide.querySelector('.guide-intro').textContent = winconPreview(group);
  guide.querySelector('.leave-detail').textContent = '← Back to ' + (detailKey ? 'streak' : document.body.dataset.layout.toLowerCase());
  const list = guide.querySelector('.guide-list');
  renderWinconSections(list, group);
  guide.showModal();
  guide.scrollTop = 0;
}

function makeCoreBadge() {
  const badge = document.createElement('span');
  badge.className = 'wincon-core-badge';
  badge.textContent = 'Core';
  return badge;
}

function renderWinconSections(list, group) {
  renderGuideSections(list, guideSections(group, false));
  const {rules} = group;
  if (!rules.coreSectionCount) return;
  const inherited = document.createElement('section');
  inherited.className = 'inherited-rules';
  const heading = document.createElement('h3');
  heading.textContent = 'Uses core rules from ' + rules.baseName;
  const coreList = document.createElement('div');
  renderGuideSections(coreList, rules.sections.slice(-rules.coreSectionCount));
  inherited.append(heading, coreList);
  list.append(inherited);
}

function renderGuideSections(list, sections) {
  list.replaceChildren();
  sections.forEach(({icon, title, status, lines:body}) => {
    const row = document.createElement('article');
    row.innerHTML = '<img alt=""><div><h3></h3></div>';
    setGuideIcon(row.querySelector('img'), icon);
    row.querySelector('h3').textContent = title;
    if (status) {
      const badge = document.createElement('strong');
      badge.dataset.result = status;
      badge.textContent = status;
      row.append(badge);
    }
    for (const text of body) {
      const p = document.createElement('p');
      p.textContent = text;
      row.querySelector('div').append(p);
    }
    list.append(row);
  });
}

const directory = document.getElementById('wincon-directory');

function showWinconDirectory() {
  const entries = new Map(Object.entries(STREAK_WINCON_RULES));
  for (const key of availableWincons.keys()) {
    if (key !== 'playthrough' && !entries.has(key)) entries.set(key, {});
  }
  const list = directory.querySelector('.directory-list');
  list.replaceChildren();
  for (const [key, rules] of entries) {
    const name = availableWincons.get(key) || rules.name || key;
    const sections = guideSections({rules});
    if (!sections.length && !rules.preview && !availableWincons.has(key)) continue;
    const expandable = sections.length > 0;
    const row = document.createElement(expandable ? 'details' : 'div');
    const heading = document.createElement(expandable ? 'summary' : 'div');
    heading.className = 'directory-row';
    heading.innerHTML = '<img alt=""><span><strong></strong><span class="directory-preview"></span></span>';
    setGuideIcon(heading.querySelector('img'), rules.icon);
    const label = heading.querySelector('strong');
    label.textContent = rules.shortName || name;
    if (rules.core) label.append(makeCoreBadge());
    heading.querySelector('.directory-preview').textContent = winconPreview({rules});
    row.append(heading);
    if (expandable) {
      const body = document.createElement('div');
      body.className = 'directory-body';
      if (rules.shortName && rules.shortName.toLowerCase() !== name.toLowerCase()) {
        const title = document.createElement('h3');
        title.textContent = name;
        body.append(title);
      }
      const full = document.createElement('div');
      full.className = 'guide-list';
      renderWinconSections(full, {rules});
      body.append(full);
      row.append(body);
    }
    list.append(row);
  }
  directory.querySelector('.leave-detail').textContent = '← Back to ' + document.body.dataset.layout.toLowerCase();
  directory.showModal();
  directory.scrollTop = 0;
}

document.getElementById('browse-wincons').addEventListener('click', () => {
  history.pushState({...history.state, winconDirectory:true}, '');
  showWinconDirectory();
});
directory.querySelector('.leave-detail').addEventListener('click', () => history.back());
directory.addEventListener('cancel', event => {
  event.preventDefault();
  history.back();
});

guide.querySelector('.leave-detail').addEventListener('click', () => history.back());
guide.addEventListener('cancel', event => {
  event.preventDefault();
  history.back();
});
window.addEventListener('popstate', event => {
  if (directory.open) directory.close();
  if (guide.open) guide.close();
  if (event.state?.winconDirectory) return showWinconDirectory();
  const id = event.state?.winconGuide;
  if (!id) return;
  const group = cachedCharacters?.flatMap(c => c.groups).find(g => g.id === id);
  if (group && hasGuide(group)) openGuide(group, false);
});

