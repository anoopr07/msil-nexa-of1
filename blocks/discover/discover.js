import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows: 1 headline | 2 text | 3 CTA | 4 image URL */
export default function decorate(block) {
  const [title, text, cta, im] = [...block.children].map((r) => r.firstElementChild);
  const h = el('h1', '', ...title.querySelectorAll('h1,h2,h3').length ? title.querySelector('h1,h2,h3').childNodes : title.childNodes);
  const txt = el('div', 'di-text', h, el('p', '', cellText(text)), el('div', 'di-cta', ...(cta ? cta.childNodes : [])));
  block.replaceChildren(txt, imgFrom(imgUrl(im), 'Maruti Suzuki NEXA Car', 'di-img'));
}
