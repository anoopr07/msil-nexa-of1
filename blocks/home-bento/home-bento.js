import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows (one card each): 1 image URL (optional) | 2 title | 3 text | 4 link | 5 variant: tall | light | dark | wide */
export default function decorate(block) {
  const cards = [...block.children].map((row) => {
    const [im, title, text, link, variant] = [...row.children];
    const v = cellText(variant) || 'light';
    const card = el('div', `hb-card hb-${v}`);
    const image = imgFrom(imgUrl(im), '', 'fill-img');
    if (image) card.append(image, el('div', 'hb-shade'));
    const body = el('div', 'hb-body', el('h2', '', cellText(title)), el('p', '', cellText(text)));
    card.append(body);
    if (link) card.append(el('div', 'hb-link', ...link.childNodes));
    return card;
  });
  const [tall, svc, book, wide] = cards;
  block.replaceChildren(tall, el('div', 'hb-right', el('div', 'hb-top', svc, book), wide));
}
