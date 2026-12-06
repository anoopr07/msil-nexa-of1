import { cellText, el } from '../../scripts/nexa.js';

/* rows: 1 headline | 2 text | 3 CTA | 4.. dealer rows: name | distance | address (loading-state placeholders, as on the live site) */
export default function decorate(block) {
  const rows = [...block.children];
  const [title, text, cta] = rows.slice(0, 3).map((r) => r.firstElementChild);
  const left = el('div', 'lo-left', el('h2', '', cellText(title)), el('p', '', cellText(text)), el('div', 'lo-cta', ...(cta ? cta.childNodes : [])));
  const list = el('div', 'lo-rows', ...rows.slice(3).map((r) => {
    const [n, d, a] = [...r.children].map(cellText);
    return el('div', 'lo-row', el('h3', '', n), el('b', '', d), el('span', '', a));
  }));
  block.replaceChildren(left, list);
}
