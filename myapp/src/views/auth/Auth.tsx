import React, { useState } from 'react';
import TextInput from '../../components/textinput/TextInput';
import Button from '../../components/button/Button';
import styles from './auth.module.css';

type AuthMode = 'login' | 'register';

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 5L2 7" />
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const Auth: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Submitting ${mode}:`, { email, password });
    // api call
  };

  const isLogin = mode === 'login';

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.accent} />

        <div className={styles.header}>
          <h1 className={styles.title}>
            {isLogin ? 'Добро пожаловать' : 'Создать аккаунт'}
          </h1>
          <p className={styles.subtitle}>
            {isLogin
              ? 'Войдите, чтобы продолжить чтение'
              : 'Присоединяйтесь к нашему архиву'}
          </p>
        </div>

        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={isLogin}
            className={`${styles.tab} ${isLogin ? styles.tabActive : ''}`}
            onClick={() => setMode('login')}
          >
            Вход
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isLogin}
            className={`${styles.tab} ${!isLogin ? styles.tabActive : ''}`}
            onClick={() => setMode('register')}
          >
            Регистрация
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <TextInput
            label="Электронная почта"
            type="email"
            placeholder="reader@library.org"
            icon={<MailIcon />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <TextInput
            label="Пароль"
            type="password"
            placeholder="••••••••"
            icon={<LockIcon />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />

          <Button type="submit" variant="primary" size="lg" className={styles.submitBtn}>
            {isLogin ? 'Войти в библиотеку' : 'Зарегистрироваться'}
          </Button>
        </form>

        <p className={styles.footer}>
          {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
          <button
            type="button"
            className={styles.switchLink}
            onClick={() => setMode(isLogin ? 'register' : 'login')}
          >
            {isLogin ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;