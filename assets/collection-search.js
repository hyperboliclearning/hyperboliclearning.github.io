(() => {
  const search = document.getElementById('collection-search');
  if (!search) return;

  const form = search.querySelector('form');
  const { query, field, venue, year } = form.elements;
  const actions = search.querySelector('.search-actions');
  const clear = search.querySelector('.search-clear');
  const copy = search.querySelector('.search-copy');
  const copyLabel = copy.querySelector('span');
  const manualLink = search.querySelector('.share-url');
  const count = search.querySelector('.search-count');
  const narrow = window.matchMedia('(max-width: 420px)');
  const results = search.querySelector('.search-results');
  const empty = search.querySelector('.search-empty');

  const compact = text => text.replace(/\s+/g, ' ').trim();
  const normalize = text => compact(text.normalize('NFKD').toLowerCase()
    .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}+]+/gu, ' '));

  function venueName(publication) {
    // The source puts "Workshop" both before and after the year.
    const workshop = /\bworkshops?\b/i.test(publication);
    const parent = publication.split(/\b(?:19|20)\d{2}\b/)[0].trim()
      .replace(/ (short paper|workshops?)$/i, '')
      .replace(/^Findings of (.+)$/i, '$1 Findings')
      .replace(/^arxiv$/i, 'arXiv')
      .replace(/^(WWW|TheWebConf)$/i, 'TheWebConf (WWW)');
    return workshop ? parent + ' Workshop' : parent;
  }

  // The weekly sync emits the same citation in conference and topic lists.
  // Parse the rendered entries once, starting at the title to skip any category prefix.
  const papers = new Map();
  for (const item of document.querySelectorAll('#papers-by-conference ~ ol > li')) {
    const link = item.querySelector('a');
    if (!link) continue;
    const title = compact(link.textContent);
    const key = title.normalize('NFKC').toLowerCase();
    if (papers.has(key)) continue;

    let line = 0;
    const parts = ['', ''];
    const extras = [];
    for (let node = link.nextSibling; node; node = node.nextSibling) {
      if (node.nodeName === 'BR') {
        line++;
      } else if (node.nodeName === 'A') {
        extras.push(node);
      } else if (line < parts.length) {
        parts[line] += node.textContent;
      }
    }
    const publication = compact(parts[0]).replace(/^[,.\s]+|[,.\s]+$/g, '');
    const authors = compact(parts[1]);
    const name = venueName(publication);
    const date = publication.match(/\b(?:19|20)\d{2}\b/)?.[0] || '';
    const fields = {
      title: normalize(title),
      authors: normalize(authors),
      all: normalize([title, authors, publication, name, ...extras.map(a => a.textContent)].join(' '))
    };
    papers.set(key, { link, authors, publication, extras, venue: name, year: date, fields });
  }
  if (!papers.size) return;

  const entries = [...papers.values()].sort((a, b) => b.year.localeCompare(a.year));
  const venues = new Set(entries.map(paper => paper.venue).filter(Boolean));
  const years = new Set(entries.map(paper => paper.year).filter(Boolean));
  [...venues].sort((a, b) => a.localeCompare(b)).forEach(name => venue.add(new Option(name, name)));
  years.forEach(date => year.add(new Option(date, date)));

  function renderPaper(paper) {
    const row = document.createElement('li');
    row.append(paper.link.cloneNode(true));
    const details = document.createElement('div');
    if (paper.publication) {
      const label = document.createElement('span');
      label.textContent = paper.publication;
      details.append(label);
    }
    for (const link of paper.extras) {
      const extra = link.cloneNode(true);
      if (extra.textContent.startsWith('http')) extra.textContent = 'Website';
      if (details.hasChildNodes()) details.append(' · ');
      details.append(extra);
    }
    if (details.hasChildNodes()) row.append(details);
    if (paper.authors) {
      const byline = document.createElement('div');
      byline.className = 'search-authors';
      byline.textContent = paper.authors;
      row.append(byline);
    }
    return row;
  }

  function setPlaceholder() {
    const all = narrow.matches ? 'Title, author…' : 'Title, author, venue or year';
    query.placeholder = { all, title: 'Paper title', authors: 'Author name' }[field.value];
  }

  function update() {
    const text = query.value.trim();
    const active = Boolean(text || venue.value || year.value);
    const terms = text ? normalize(text).split(' ') : [];
    const matches = active ? entries.filter(paper =>
      (!venue.value || paper.venue === venue.value) &&
      (!year.value || paper.year === year.value) &&
      terms.every(term => term && paper.fields[field.value].includes(term))
    ) : [];
    const size = active ? matches.length : entries.length;
    count.textContent = active ? size + (size === 1 ? ' result' : ' results') : size + ' entries';
    setPlaceholder();
    search.classList.toggle('is-filtered', active);
    actions.hidden = !active && field.value === 'all';
    results.hidden = !matches.length;
    empty.hidden = !active || matches.length > 0;
    results.replaceChildren(...matches.map(renderPaper));
  }

  // Keep the URL usable as a bookmark without adding a history item for every keystroke.
  const filters = { q: query, field, venue, year };
  function filterURL() {
    const url = new URL(location.href);
    for (const [key, control] of Object.entries(filters)) {
      const value = control.value.trim();
      if (!value || (control === field && value === 'all')) url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    }
    url.hash = search.id;
    return url;
  }

  function restoreFilters() {
    resetCopy();
    const params = new URLSearchParams(location.search);
    for (const [key, control] of Object.entries(filters)) {
      const value = params.get(key) || '';
      control.value = value;
      if (control.selectedIndex === -1) control.selectedIndex = 0;
    }
    update();
  }

  let copyTimer;
  function resetCopy() {
    clearTimeout(copyTimer);
    copyLabel.textContent = 'Copy link';
    manualLink.hidden = true;
  }

  copy.addEventListener('click', async () => {
    const url = filterURL().href;
    try {
      await navigator.clipboard.writeText(url);
      copyLabel.textContent = 'Copied!';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(resetCopy, 2000);
    } catch {
      // Leave a selectable URL if clipboard access is unavailable.
      manualLink.value = url;
      manualLink.hidden = false;
      manualLink.select();
    }
  });

  function changeFilters() {
    resetCopy();
    update();
    const url = filterURL();
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
  }

  narrow.addEventListener('change', setPlaceholder);
  form.addEventListener('submit', event => event.preventDefault());
  query.addEventListener('input', changeFilters);
  form.addEventListener('change', event => {
    if (event.target !== query) changeFilters();
  });
  clear.addEventListener('click', () => {
    form.reset();
    changeFilters();
    query.focus();
  });
  window.addEventListener('popstate', restoreFilters);
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreFilters();
  });
  restoreFilters();
  search.hidden = false;
})();
