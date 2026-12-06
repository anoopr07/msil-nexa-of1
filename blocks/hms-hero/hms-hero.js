import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows: 1 background image URL | 2 headline | 3 intro text */
export default function decorate(block) {
  const [bg, title, text] = [...block.children].map((r) => r.firstElementChild);
  block.replaceChildren(
    imgFrom(imgUrl(bg), '', 'fill-img', true),
    el('h1', '', cellText(title)),
    el('p', '', cellText(text)),
  );
}
