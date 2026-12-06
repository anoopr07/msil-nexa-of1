import { cellText, el, imgFrom, imgUrl } from '../../scripts/nexa.js';

/* rows: 1 steps (list) | 2 image URL | 3 image caption | 4 counter | 5 question | 6 options (list) | 7 hint | 8 Next link */
export default function decorate(block) {
  const [steps, im, cap, count, q, opts, hint, next] = [...block.children].map((r) => r.firstElementChild);
  const stepEl = el('div', 'qz-steps', ...[...steps.querySelectorAll('li')].map((li, i) => el('div', i ? 'qz-step' : 'qz-step on', el('i', '', String(i + 1)), cellText(li))));
  const left = el('div', 'qz-img', imgFrom(imgUrl(im), cellText(cap), 'fill-img'), el('span', '', cellText(cap)));
  const right = el('div', 'qz-panel',
    el('div', 'qz-count', cellText(count)),
    el('h2', '', cellText(q)),
    el('ul', 'qz-opts', ...[...opts.querySelectorAll('li')].map((li) => el('li', '', cellText(li)))),
    el('div', 'qz-hint', cellText(hint)),
    el('div', 'qz-next', ...(next ? next.childNodes : [])));
  block.replaceChildren(stepEl, el('div', 'qz-card', left, right));
}
