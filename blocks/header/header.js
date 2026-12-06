import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

async function inject(el, url, cls) {
  if (!el) return;
  try {
    const resp = await fetch(url);
    if (resp.ok) {
      el.innerHTML = await resp.text();
      el.classList.add(cls);
    }
  } catch (e) { /* keep text fallback */ }
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  while (fragment.firstElementChild) nav.append(fragment.firstElementChild);

  ['brand', 'sections', 'tools'].forEach((c, i) => {
    const section = nav.children[i];
    if (section) section.classList.add(`nav-${c}`);
  });

  await inject(nav.querySelector('.nav-brand a'), '/icons/logo.svg', 'nav-brand-logo');
  await inject(nav.querySelector('.nav-tools a'), '/icons/maruti-suzuki.svg', 'nav-tools-logo');

  const wrapper = document.createElement('div');
  wrapper.className = 'nav-wrapper';
  wrapper.append(nav);
  block.append(wrapper);
}
