import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { getToken, setToken, removeToken, getRefreshToken } from '@/utils/token';
import { API_BASE_URL, ENDPOINTS } from './endpoints';
import type { ApiError, RefreshTokenResponse } from './types';

class ApiClient {
    private client: AxiosInstance;
    private isRefreshing = false;
    private failedQueue: Array<{
        resolve: (value?: unknown) => void;
        reject: (error?: unknown) => void;
    }> = [];

    constructor() {
        this.client = axios.create({
            baseURL: API_BASE_URL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.setupInterceptors();
    }

    private setupInterceptors(): void {
        // Request interceptor - attach JWT token
        this.client.interceptors.request.use(
            (config) => {
                const token = getToken();
                if (token && config.headers) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor - handle token refresh
        this.client.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

                // Handle 401 Unauthorized - attempt token refresh
                if (error.response?.status === 401 && !originalRequest._retry) {
                    if (this.isRefreshing) {
                        return new Promise((resolve, reject) => {
                            this.failedQueue.push({ resolve, reject });
                        })
                            .then(() => this.client(originalRequest))
                            .catch((err) => Promise.reject(err));
                    }

                    originalRequest._retry = true;
                    this.isRefreshing = true;

                    try {
                        const refreshToken = getRefreshToken();
                        if (!refreshToken) {
                            throw new Error('No refresh token available');
                        }

                        const { data } = await axios.post<RefreshTokenResponse>(
                            `${API_BASE_URL}${ENDPOINTS.AUTH.REFRESH}`,
                            { refreshToken }
                        );

                        setToken(data.accessToken, data.refreshToken);

                        // Retry all queued requests
                        this.failedQueue.forEach(({ resolve }) => resolve());
                        this.failedQueue = [];

                        return this.client(originalRequest);
                    } catch (refreshError) {
                        this.failedQueue.forEach(({ reject }) => reject(refreshError));
                        this.failedQueue = [];
                        removeToken();
                        window.location.href = '/login';
                        return Promise.reject(refreshError);
                    } finally {
                        this.isRefreshing = false;
                    }
                }

                return Promise.reject(this.normalizeError(error));
            }
        );
    }

    private normalizeError(error: unknown): ApiError {
        if (axios.isAxiosError(error)) {
            const status = error.response?.status ?? 0;
            const message = error.response?.data?.message ?? error.message;

            return {
                status,
                message,
                type: this.categorizeError(status),
                originalError: error,
            };
        }

        return {
            status: 0,
            message: 'An unexpected error occurred',
            type: 'network',
            originalError: error,
        };
    }

    private categorizeError(status: number): 'client' | 'server' | 'network' | 'auth' {
        if (status === 0) return 'network';
        if (status === 401 || status === 403) return 'auth';
        if (status >= 400 && status < 500) return 'client';
        if (status >= 500) return 'server';
        return 'network';
    }

    // Typed HTTP methods
    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.get<T>(url, config);
        return response.data;
    }

    async post<T, D = unknown>(
        url: string,
        data?: D,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const response = await this.client.post<T>(url, data, config);
        return response.data;
    }

    async put<T, D = unknown>(
        url: string,
        data?: D,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const response = await this.client.put<T>(url, data, config);
        return response.data;
    }

    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.delete<T>(url, config);
        return response.data;
    }

    async patch<T, D = unknown>(
        url: string,
        data?: D,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const response = await this.client.patch<T>(url, data, config);
        return response.data;
    }
}

// Singleton instance
export const apiClient = new ApiClient();
