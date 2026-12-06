import { cellText, el, imgFrom } from '../../scripts/nexa.js';

/* rows: 1 background image URL | 2 logo image URL (optional) | 3 tagline (optional) | 4 CTAs (secondary + primary) */
export default function decorate(block) {
  const [bg, logo, tag, ctas] = [...block.children].map((r) => r.firstElementChild);
  block.replaceChildren(...[
    imgFrom(cellText(bg), '', 'mh-bg', true),
    imgFrom(cellText(logo), '', 'mh-logo', true),
    cellText(tag) ? el('p', 'mh-tag', cellText(tag)) : null,
    el('div', 'mh-ctas', ...(ctas ? ctas.childNodes : [])),
  ].filter(Boolean));
}
