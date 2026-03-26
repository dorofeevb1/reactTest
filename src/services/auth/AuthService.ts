import { apiClient } from '../../shared/api';
import { TokenStorageFactory } from './TokenStorage';
import type { AuthResponse, LoginCredentials } from '../../shared/types';

class AuthService {
  async login(credentials: LoginCredentials, remember: boolean): Promise<AuthResponse> {
    const data = await apiClient.post<AuthResponse>('/auth/login', credentials);

    const storage = TokenStorageFactory.create(remember);
    storage.setToken(data.accessToken);
    apiClient.setAuthToken(data.accessToken);

    return data;
  }

  logout(): void {
    TokenStorageFactory.clearAll();
    apiClient.setAuthToken(null);
  }

  restoreSession(): string | null {
    const token = TokenStorageFactory.resolveToken();
    if (token) {
      apiClient.setAuthToken(token);
    }
    return token;
  }
}

export const authService = new AuthService();
