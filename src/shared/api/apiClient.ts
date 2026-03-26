import { HttpClient } from './HttpClient';
import { AppConfig } from '../config/app.config';

export const apiClient = new HttpClient(AppConfig.API_BASE_URL);
