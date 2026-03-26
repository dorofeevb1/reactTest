import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LoginForm } from '../../features/auth';
import { Routes } from '../../shared/config/app.config';
import styles from './LoginPage.module.css';

export function LoginPage() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) navigate(Routes.PRODUCTS, { replace: true });
  }, [isAuthenticated, navigate]);

  return (
    <div className={styles.wrapper}>
      <LoginForm />
    </div>
  );
}
