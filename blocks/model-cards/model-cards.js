import { cellText, el, imgFrom } from '../../scripts/nexa.js';

/* rows: 1 headline | 2 lead text | 3 variant: dark | black | wide2 | tiles | 4.. cards: image URL | title | subtitle | description | list */
export default function decorate(block) {
  const rows = [...block.children];
  const [title, lead, variant] = rows.slice(0, 3).map((r) => r.firstElementChild);
  cellText(variant).split(/\s+/).filter(Boolean).forEach((v) => block.classList.add(v));
  const cards = rows.slice(3).map((r) => {
    const [im, t, sub, desc, list] = [...r.children];
    const body = el('div', 'mc-body', el('h3', '', cellText(t)));
    if (cellText(sub)) body.append(el('p', 'mc-sub', cellText(sub)));
    if (cellText(desc)) body.append(el('p', '', cellText(desc)));
    if (list && list.querySelector('li')) body.append(el('ul', '', ...[...list.querySelectorAll('li')].map((li) => el('li', '', cellText(li)))));
    return el('div', 'mc-card', imgFrom(cellText(im), cellText(t), '', false), body);
  });
  block.replaceChildren(el('h2', '', cellText(title)), el('p', 'mc-lead', cellText(lead)), el('div', 'mc-grid', ...cards));
}
