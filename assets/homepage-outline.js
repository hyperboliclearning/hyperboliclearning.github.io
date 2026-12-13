// Old bookmarks to the second half of the guide still use /#section.
const nextPage = document.querySelector('.guide-pagination a[rel="next"]');
function forwardMovedSection() {
  if (!nextPage || nextPage.origin !== location.origin) return;
  const id = location.hash.slice(1);
  const moved = /^(?:[4-7]\d?-[a-z0-9-]+|ref-[a-z0-9-]+|attention-example|geometry-in-foundation-models|product-ranking|contributors|references)$/;
  if (!moved.test(id) || document.getElementById(id)) return;
  const target = new URL(nextPage.href);
  target.search = location.search;
  target.hash = id;
  location.replace(target.href);
}
forwardMovedSection();
window.addEventListener('hashchange', forwardMovedSection);

const outline = document.querySelector('.sticky-outline details');
const narrow = window.matchMedia('(max-width: 1000px)');
function setOutlineMode() {
  outline.open = !narrow.matches;
}
setOutlineMode();
narrow.addEventListener('change', setOutlineMode);
outline.addEventListener('click', event => {
  if (narrow.matches && event.target.closest('a')) outline.open = false;
});

// Only links on this page participate in scroll tracking.
const outlineLinks = [...outline.querySelectorAll('a[href^="#"]')];
const outlineSections = outlineLinks.map(link => document.getElementById(link.hash.slice(1)));
let outlineFramePending = false;

function updateOutline() {
  let current = 0;
  outlineSections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= 130) current = index;
  });
  outlineLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  outlineFramePending = false;
}

if (outlineLinks.length) {
  window.addEventListener('scroll', () => {
    if (outlineFramePending) return;
    outlineFramePending = true;
    requestAnimationFrame(updateOutline);
  }, { passive: true });
  window.addEventListener('resize', updateOutline);
  window.addEventListener('load', updateOutline);
  updateOutline();
}

// The static links return to a citation even without JS. For repeated citations,
// remember the precise one clicked, including a jump from page 1 to page 2.
let pendingCitation;
document.addEventListener('click', event => {
  const link = event.target.closest('.paper-cite a');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const source = { ref: link.hash, id: link.id, firstPage: Boolean(nextPage) };
  if (!nextPage) {
    pendingCitation = source;
    return;
  }
  try {
    sessionStorage.setItem('guide-citation', JSON.stringify(source));
  } catch { /* The static link still works with storage disabled. */ }
});

if (document.querySelector('.refs-list')) {
  try {
    pendingCitation = JSON.parse(sessionStorage.getItem('guide-citation'));
    sessionStorage.removeItem('guide-citation');
  } catch { /* Storage is optional. */ }

  function updateReturnLink() {
    const source = pendingCitation || history.state?.citation;
    pendingCitation = null;
    const target = document.getElementById(location.hash.slice(1));
    const link = target?.querySelector('.ref-return');
    if (!link) return;
    link.dataset.fallback ??= link.getAttribute('href');
    link.setAttribute('href', link.dataset.fallback);
    if (!source || source.ref !== location.hash || !/^cite-[a-z0-9-]+$/.test(source.id)) return;
    const firstPage = document.querySelector('.guide-pagination a[rel="prev"]');
    const path = source.firstPage ? firstPage.pathname : '';
    link.setAttribute('href', path + '#' + source.id);
    history.replaceState({ ...history.state, citation: source }, '');
  }
  window.addEventListener('hashchange', updateReturnLink);
  window.addEventListener('pageshow', updateReturnLink);
  updateReturnLink();
}
