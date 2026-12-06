import { cellText, el, imgFrom } from '../../scripts/nexa.js';

/* rows: 1 background image URL | 2 headline | 3 sub text | 4 thumbnail URLs (list; optional) */
export default function decorate(block) {
  const [bg, title, sub, thumbs] = [...block.children].map((r) => r.firstElementChild);
  const t = thumbs ? [...thumbs.querySelectorAll('li')].map((li) => imgFrom(cellText(li), '', '', false)).filter(Boolean) : [];
  block.replaceChildren(...[
    imgFrom(cellText(bg), '', 'fill-img'),
    el('h2', '', cellText(title)),
    cellText(sub) ? el('p', 'mb-sub', cellText(sub)) : null,
    t.length ? el('div', 'mb-thumbs', ...t) : null,
  ].filter(Boolean));
}
