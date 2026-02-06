import type { ApiError } from '@/api/types';

export const getUserFriendlyMessage = (error: ApiError): string => {
    switch (error.type) {
        case 'auth':
            return 'Your session has expired. Please log in again.';

        case 'network':
            return 'Unable to connect to the server. Please check your internet connection and try again.';

        case 'client':
            if (error.status === 400) {
                return error.message || 'Invalid request. Please check your input.';
            }
            if (error.status === 404) {
                return 'The requested resource was not found.';
            }
            return error.message || 'An error occurred with your request.';

        case 'server':
            return 'A server error occurred. Our team has been notified. Please try again later.';

        default:
            return 'An unexpected error occurred. Please try again.';
    }
};

export const shouldRetry = (error: ApiError): boolean => {
    return error.type === 'network' || error.type === 'server';
};

export const getRetryDelay = (attemptNumber: number): number => {
    return Math.min(1000 * Math.pow(2, attemptNumber), 30000);
};
