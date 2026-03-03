/**
 * Reusable sortable table component.
 *
 * @param {HTMLElement} container
 * @param {Object} options
 * @param {Array<{key, label, align?, render?}>} options.columns
 * @param {Array<Object>} options.data
 * @param {string} [options.defaultSort]
 * @param {string} [options.defaultDir='desc']
 * @param {Function} [options.onRowClick]
 */
export function renderDataTable(container, options) {
  const { columns, data, defaultSort, defaultDir = 'desc', onRowClick } = options;

  let sortKey = defaultSort || columns[0].key;
  let sortDir = defaultDir;

  function render() {
    const sorted = [...data].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av;
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });

    const html = `
      <div class="table-scroll">
      <table class="ui sortable celled table" role="table">
        <thead>
          <tr>
            ${columns
              .map(
                (col) => `
              <th class="${col.key === sortKey ? `sorted ${sortDir === 'asc' ? 'ascending' : 'descending'}` : ''}"
                  style="text-align: ${col.align || 'left'}; cursor: pointer;"
                  data-sort="${col.key}"
                  role="columnheader"
                  aria-sort="${col.key === sortKey ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}">
                ${col.label}
              </th>
            `,
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${sorted
            .map(
              (row, i) => `
            <tr style="${onRowClick ? 'cursor:pointer;' : ''}" data-index="${i}">
              ${columns
                .map(
                  (col) => `
                <td style="text-align: ${col.align || 'left'};">
                  ${col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              `,
                )
                .join('')}
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
      </div>
    `;

    container.innerHTML = html;

    // Sort click handlers
    container.querySelectorAll('th[data-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (sortKey === key) {
          sortDir = sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          sortKey = key;
          sortDir = 'desc';
        }
        render();
      });
    });

    // Row click handlers
    if (onRowClick) {
      container.querySelectorAll('tbody tr').forEach((tr) => {
        tr.addEventListener('click', () => {
          const idx = parseInt(tr.dataset.index, 10);
          onRowClick(sorted[idx], idx);
        });
      });
    }
  }

  render();
}
