import { cellText, el, imgFrom } from '../../scripts/nexa.js';

/* rows: 1 background image URL | 2 logo image URL | 3 CTAs (strong/em links) | 4 note (T&C) */
export default function decorate(block) {
  const [bg, logo, ctas, note] = [...block.children].map((r) => r.firstElementChild);
  const frag = [
    imgFrom(cellText(bg), '', 'hh-bg', true),
    imgFrom(cellText(logo), 'Introducing the electric SUV e VITARA', 'hh-logo', true),
    el('div', 'hh-ctas', ...(ctas ? [...ctas.childNodes] : [])),
    el('div', 'hh-note', ...(note ? [...note.childNodes] : [])),
  ];
  block.replaceChildren(...frag.filter(Boolean));
}
