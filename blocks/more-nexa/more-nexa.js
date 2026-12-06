import { cellText, el, imgFrom } from '../../scripts/nexa.js';

/* rows: 1 headline | 2.. car: image URL | name */
export default function decorate(block) {
  const rows = [...block.children];
  const cars = rows.slice(1).map((r) => {
    const [im, name] = [...r.children];
    return el('div', 'mn-car', imgFrom(cellText(im), cellText(name), '', false), el('span', '', cellText(name)));
  });
  block.replaceChildren(el('h2', '', cellText(rows[0].firstElementChild)), el('div', 'mn-cars', ...cars));
}
