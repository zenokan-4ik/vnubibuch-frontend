import React from 'react';
import TableView from '../../components/tableview/TableView';
import useDashboardData from '../../hooks/useDashboardData';
import styles from './Main.module.css';

const Main: React.FC = () => {
  const { data, loading, error } = useDashboardData();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Главная</h1>
        <p className={styles.subtitle}>Статистика библиотеки</p>

        {error && (
          <div className={styles.error}>
            Ошибка загрузки данных: {error}
          </div>
        )}

        <div className={styles.tableContainer}>
          <TableView data={data} loading={loading} />
        </div>
      </div>
    </div>
  );
};

export default Main;