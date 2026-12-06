import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows: 1 image URL | 2 headline | 3 description of the active item | 4 item titles (list; first is active) */
export default function decorate(block) {
  const [im, title, desc, items] = [...block.children].map((r) => r.firstElementChild);
  const lis = [...items.querySelectorAll('li')].map((li, i) => el('li', i ? '' : 'on', cellText(li)));
  const more = el('a', '', 'Know More \u2192');
  more.href = '#';
  block.replaceChildren(
    el('div', 'mf-bg', imgFrom(imgUrl(im), '', 'fill-img')),
    el('h2', '', cellText(title)),
    el('div', 'mf-desc', el('p', '', cellText(desc)), more),
    el('ul', 'mf-list', ...lis),
  );
  const first = block.querySelector('.mf-list li');
  if (first) first.setAttribute('aria-current', 'true');
}
