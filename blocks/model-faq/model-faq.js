import { cellText, el } from '../../scripts/nexa.js';

/* rows: 1 headline | 2.. question | answer */
export default function decorate(block) {
  const rows = [...block.children];
  const title = cellText(rows[0].firstElementChild);
  const items = rows.slice(1).map((r, i) => {
    const [q, a] = [...r.children];
    const d = document.createElement('details');
    if (!i) d.open = true;
    const s = document.createElement('summary');
    s.textContent = cellText(q);
    d.append(s, el('p', '', cellText(a)));
    return d;
  });
  block.replaceChildren(el('h2', '', title), ...items);
}
