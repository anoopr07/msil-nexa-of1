import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  block.textContent = '';
  const footer = document.createElement('div');
  footer.className = 'footer-inner';
  const sections = [...fragment.querySelectorAll(':scope > div')];
  const names = ['tagline', 'columns', 'legal', 'bottom'];
  sections.forEach((s, i) => {
    s.classList.add(`footer-${names[i] || `extra-${i}`}`);
    footer.append(s);
  });
  block.append(footer);
}
