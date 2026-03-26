import { useLoginForm } from '../hooks/useLoginForm';
import { Icon } from '../../../shared/ui';
import styles from './LoginForm.module.css';

export function LoginForm() {
  const {
    username,
    password,
    remember,
    showPassword,
    error,
    loading,
    fieldErrors,
    setUsername,
    setPassword,
    setRemember,
    toggleShowPassword,
    handleSubmit,
  } = useLoginForm();

  return (
    <form className={styles.card} onSubmit={handleSubmit}>
      <div className={styles.logo}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M8 6L24 6L24 26L8 26L8 6Z" fill="#1a1a2e" />
          <path d="M12 10L20 10L20 14L12 14Z" fill="white" />
        </svg>
      </div>

      <h1 className={styles.title}>Добро пожаловать!</h1>
      <p className={styles.subtitle}>Пожалуйста, авторизуйтесь</p>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.field}>
        <label className={styles.label}>Почта</label>
        <div className={styles.inputWrap}>
          <Icon size={18} className={styles.inputIcon}>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 4L12 13L2 4" />
          </Icon>
          <input
            type="text"
            className={styles.input}
            placeholder="test@mail.com"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {username && (
            <button type="button" className={styles.clearBtn} onClick={() => setUsername('')}>
              ×
            </button>
          )}
        </div>
        {fieldErrors.username && <span className={styles.fieldError}>{fieldErrors.username}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Пароль</label>
        <div className={styles.inputWrap}>
          <Icon size={18} className={styles.inputIcon}>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0110 0v4" />
          </Icon>
          <input
            type={showPassword ? 'text' : 'password'}
            className={styles.input}
            placeholder="••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="button" className={styles.togglePassword} onClick={toggleShowPassword}>
            <Icon size={18}>
              {showPassword ? (
                <>
                  <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </>
              ) : (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </Icon>
          </button>
        </div>
        {fieldErrors.password && <span className={styles.fieldError}>{fieldErrors.password}</span>}
      </div>

      <label className={styles.remember}>
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        <span>Запомнить данные</span>
      </label>

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? 'Вход...' : 'Войти'}
      </button>

      <div className={styles.divider}>или</div>

      <p className={styles.footer}>
        Нет аккаунта?{' '}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Создать
        </a>
      </p>
    </form>
  );
}
