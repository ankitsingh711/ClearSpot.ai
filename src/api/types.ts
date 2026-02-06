export interface ApiError {
    status: number;
    message: string;
    type: 'client' | 'server' | 'network' | 'auth';
    originalError: unknown;
}

export interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
