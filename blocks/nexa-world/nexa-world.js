import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows: 1 lead (italic) | 2 headline | 3 text | 4 CTA | 5 image URL | 6 tabs (list; last item is active) */
export default function decorate(block) {
  const [lead, title, text, cta, im, tabs] = [...block.children].map((r) => r.firstElementChild);
  const txt = el('div', 'nw-text', el('i', '', cellText(lead)), el('h2', '', cellText(title)), el('p', '', cellText(text)), el('div', 'nw-cta', ...(cta ? cta.childNodes : [])));
  const items = [...(tabs ? tabs.querySelectorAll('li') : [])];
  const tabEl = el('div', 'nw-tabs', ...items.map((li, i) => el(i === items.length - 1 ? 'b' : 'span', '', cellText(li))));
  block.replaceChildren(txt, imgFrom(imgUrl(im), 'NEXA World', 'nw-img'), tabEl);
}
