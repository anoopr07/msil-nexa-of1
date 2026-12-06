import { cellText, el } from '../../scripts/nexa.js';

/* rows: 1 headline | 2 text */
export default function decorate(block) {
  const [title, text] = [...block.children].map((r) => r.firstElementChild);
  block.replaceChildren(el('h2', '', cellText(title)), el('p', '', cellText(text)));
}
