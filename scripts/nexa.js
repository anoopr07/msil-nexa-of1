/** DA strips <img>; image URLs arrive as plain text in cells and become <img> here. */
export function convertTextToImages(block) {
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    if (cell.querySelector('picture, img')) return;
    const text = cell.textContent.trim();
    if (/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)/i.test(text)
      || /^https?:\/\/.*\/(dw|image|media|assets|dynamicmedia)\//i.test(text)) {
      const img = document.createElement('img');
      img.src = text;
      img.alt = '';
      img.loading = 'lazy';
      cell.textContent = '';
      cell.appendChild(img);
    }
  });
}

/** Return the text of a cell, or '' */
export function cellText(cell) {
  return cell ? cell.textContent.trim() : '';
}

/** Create an element with class and optional children */
export function el(tag, cls, ...kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  kids.flat().filter(Boolean).forEach((k) => e.append(k));
  return e;
}

/** Image element from a URL string */
export function imgFrom(url, alt = '', cls = '', eager = true) {
  if (!url) return null;
  const i = document.createElement('img');
  i.src = url;
  i.alt = alt;
  if (cls) i.className = cls;
  i.loading = eager ? 'eager' : 'lazy';
  return i;
}

/** Image URL from a cell: an <img>/<picture> (generated content) or plain text (DA-authored content). */
export function imgUrl(cell) {
  if (!cell) return '';
  const img = cell.querySelector('img');
  if (img) return img.currentSrc || img.src || img.getAttribute('src') || '';
  return cell.textContent.trim();
}
