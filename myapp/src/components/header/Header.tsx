import React from 'react';
import { Link, NavLink } from 'react-router';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const getLinkClassName = ({ isActive }: { isActive: boolean }) => 
    `${styles.link} ${isActive ? styles.active : ''}`;

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo / Home Link */}
        <Link to="/" className={styles.logo}>
          Библиотека
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <NavLink to="/" end className={getLinkClassName}>
            Главная
          </NavLink>
          
          <NavLink to="/about" className={getLinkClassName}>
            О проекте
          </NavLink>
          
          <NavLink to="/admin" className={getLinkClassName}>
            Админ
          </NavLink>

          <NavLink to="/auth" className={getLinkClassName}>
            Аккаунт
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;