import { cellText, el, imgFrom } from '../../scripts/nexa.js';

/* rows: 1 background image URL | 2 headline | 3 intro text */
export default function decorate(block) {
  const [bg, title, text] = [...block.children].map((r) => r.firstElementChild);
  block.replaceChildren(
    imgFrom(cellText(bg), '', 'fill-img', true),
    el('h1', '', cellText(title)),
    el('p', '', cellText(text)),
  );
}
