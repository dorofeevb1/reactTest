import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ErrorBoundary } from './app/ErrorBoundary';
import { AppRouter } from './app/AppRouter';
import { useAuthStore } from './store/authStore';
import { AppConfig } from './shared/config/app.config';

export default function App() {
  const restoreSession = useAuthStore((s) => s.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return (
    <ErrorBoundary>
      <AppRouter />
      <ToastContainer
        position="bottom-right"
        autoClose={AppConfig.TOAST_AUTO_CLOSE_MS}
      />
    </ErrorBoundary>
  );
}
