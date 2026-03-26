import { StorageKeys } from '../../shared/config/app.config';

export interface ITokenStorage {
  getToken(): string | null;
  setToken(token: string): void;
  removeToken(): void;
}

class PersistentTokenStorage implements ITokenStorage {
  getToken(): string | null {
    return localStorage.getItem(StorageKeys.AUTH_TOKEN);
  }

  setToken(token: string): void {
    localStorage.setItem(StorageKeys.AUTH_TOKEN, token);
  }

  removeToken(): void {
    localStorage.removeItem(StorageKeys.AUTH_TOKEN);
  }
}

class SessionTokenStorage implements ITokenStorage {
  getToken(): string | null {
    return sessionStorage.getItem(StorageKeys.AUTH_TOKEN);
  }

  setToken(token: string): void {
    sessionStorage.setItem(StorageKeys.AUTH_TOKEN, token);
  }

  removeToken(): void {
    sessionStorage.removeItem(StorageKeys.AUTH_TOKEN);
  }
}

export class TokenStorageFactory {
  static create(persistent: boolean): ITokenStorage {
    return persistent ? new PersistentTokenStorage() : new SessionTokenStorage();
  }

  static resolveToken(): string | null {
    return (
      localStorage.getItem(StorageKeys.AUTH_TOKEN) ||
      sessionStorage.getItem(StorageKeys.AUTH_TOKEN)
    );
  }

  static clearAll(): void {
    localStorage.removeItem(StorageKeys.AUTH_TOKEN);
    sessionStorage.removeItem(StorageKeys.AUTH_TOKEN);
  }
}
