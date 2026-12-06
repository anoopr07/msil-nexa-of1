import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows (one tile each): 1 background image URL (optional) | 2 headline | 3 text | 4 CTA link */
export default function decorate(block) {
  const tiles = [...block.children].map((row) => {
    const [im, t, text, cta] = [...row.children];
    const tile = el('div', 'cp-tile');
    const image = imgFrom(imgUrl(im), '', 'fill-img');
    if (image) tile.append(image, el('div', 'cp-shade'));
    tile.append(el('div', 'cp-body', el('h3', '', cellText(t)), el('p', '', cellText(text)), el('div', 'cp-cta', ...(cta ? cta.childNodes : []))));
    return tile;
  });
  block.replaceChildren(...tiles);
}
