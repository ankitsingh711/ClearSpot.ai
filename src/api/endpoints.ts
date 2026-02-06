export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
export const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3000/ws';

export const ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login',
        REFRESH: '/auth/refresh',
        LOGOUT: '/auth/logout',
    },
    SITES: {
        LIST: '/sites',
        DETAIL: (id: string) => `/sites/${id}`,
    },
    ALARMS: {
        LIST: '/alarms',
        DETAIL: (id: string) => `/alarms/${id}`,
    },
} as const;
