import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Routes } from '../shared/config/app.config';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to={Routes.LOGIN} replace />;
  }

  return <>{children}</>;
}
