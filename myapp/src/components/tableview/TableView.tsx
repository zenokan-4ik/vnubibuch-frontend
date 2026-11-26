import React from 'react';
import styles from './tableview.module.css';

interface TableViewProps {
  data: Record<string, string | number | null>;
  loading?: boolean;
  className?: string;
}

const TableView: React.FC<TableViewProps> = ({ data, loading = false, className }) => {
  if (loading) {
    return (
      <div className={`${styles.tableWrapper} ${className || ''}`}>
        <div className={styles.loading}>Загрузка данных...</div>
      </div>
    );
  }

  return (
    <div className={`${styles.tableWrapper} ${className || ''}`}>
      <table className={styles.table}>
        <tbody>
          {Object.entries(data).map(([key, value]) => (
            <tr key={key} className={styles.row}>
              <td className={styles.key}>{key}</td>
              <td className={styles.value}>{value !== null && value !== undefined ? value : 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableView;