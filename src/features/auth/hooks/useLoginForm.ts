import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { useAuthStore } from '../../../store/authStore';
import { Routes } from '../../../shared/config/app.config';

interface FieldErrors {
  username?: string;
  password?: string;
}

interface LoginFormState {
  username: string;
  password: string;
  remember: boolean;
  showPassword: boolean;
  error: string;
  loading: boolean;
  fieldErrors: FieldErrors;
}

interface LoginFormActions {
  setUsername: (value: string) => void;
  setPassword: (value: string) => void;
  setRemember: (value: boolean) => void;
  toggleShowPassword: () => void;
  handleSubmit: (e: FormEvent) => Promise<void>;
}

type UseLoginFormReturn = LoginFormState & LoginFormActions;

export function useLoginForm(): UseLoginFormReturn {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const validate = (): boolean => {
    const errors: FieldErrors = {};
    if (!username.trim()) errors.username = 'Поле обязательно для заполнения';
    if (!password.trim()) errors.password = 'Поле обязательно для заполнения';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validate()) return;

    setLoading(true);
    try {
      await login({ username, password }, remember);
      navigate(Routes.PRODUCTS);
    } catch (error) {
      if (error instanceof AxiosError && error.response) {
        setError('Неверный логин или пароль');
      } else {
        setError('Ошибка сети. Проверьте подключение к интернету');
      }
    } finally {
      setLoading(false);
    }
  };

  return {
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
    toggleShowPassword: () => setShowPassword((prev) => !prev),
    handleSubmit,
  };
}
