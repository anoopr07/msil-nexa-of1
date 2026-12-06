import { cellText } from '../../scripts/nexa.js';

/* rows: 1 header cells (first cell is the dimension label) | 2.. one row per dimension: label | value per product */
export default function decorate(block) {
  const rows = [...block.children];
  if (!rows.length) return;
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  [...rows[0].children].forEach((c) => {
    const th = document.createElement('th');
    th.textContent = cellText(c);
    hr.append(th);
  });
  thead.append(hr);
  const tbody = document.createElement('tbody');
  rows.slice(1).forEach((row) => {
    const tr = document.createElement('tr');
    [...row.children].forEach((c) => {
      const td = document.createElement('td');
      td.textContent = cellText(c);
      tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(thead, tbody);
  const wrap = document.createElement('div');
  wrap.className = 'ct-scroll';
  wrap.append(table);
  block.replaceChildren(wrap);
}
