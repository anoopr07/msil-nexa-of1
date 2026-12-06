import { cellText, el } from '../../scripts/nexa.js';

/* rows: 1 model name | 2 top links (list, first is active) | 3 section links (list) | 4 active section name */
export default function decorate(block) {
  const [name, top, row, active] = [...block.children].map((r) => r.firstElementChild);
  const topLinks = [...top.querySelectorAll('li')].map((li, i) => el(i ? 'span' : 'b', '', cellText(li)));
  const act = cellText(active);
  const rowLinks = [...row.querySelectorAll('li')].map((li) => el(cellText(li) === act ? 'b' : 'span', '', cellText(li)));
  block.replaceChildren(
    el('div', 'ms-a', el('h1', '', cellText(name)), el('nav', '', ...topLinks)),
    el('div', 'ms-b', ...rowLinks),
  );
}
