export default function Table({ columns, rows, emptyMsg = 'No records found.' }) {
  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} style={{ ...styles.th, width: col.width, textAlign: col.align || 'left' }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={styles.empty}>{emptyMsg}</td>
            </tr>
          ) : rows.map((row, i) => (
            <tr key={i} style={styles.tr}>
              {columns.map(col => (
                <td key={col.key} style={{ ...styles.td, textAlign: col.align || 'left' }}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  wrapper: { overflowX: 'auto', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '11px 16px', background: 'var(--bg-3)',
    fontSize: 11, fontWeight: 600, color: 'var(--text-2)',
    textTransform: 'uppercase', letterSpacing: '0.07em',
    borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap',
  },
  tr: { borderBottom: '1px solid var(--border)', transition: 'background 0.1s' },
  td: { padding: '12px 16px', fontSize: 13.5, color: 'var(--text)', verticalAlign: 'middle' },
  empty: { padding: '40px 16px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 },
};
