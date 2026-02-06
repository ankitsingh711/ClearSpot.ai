import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '@/api/types';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Stale time: 5 minutes (data considered fresh)
            staleTime: 5 * 60 * 1000,

            // Cache time: 10 minutes (data kept in cache)
            gcTime: 10 * 60 * 1000,

            // Retry configuration
            retry: (failureCount, error) => {
                const apiError = error as unknown as ApiError;

                // Don't retry on client errors
                if (apiError.type === 'client' || apiError.type === 'auth') {
                    return false;
                }

                // Retry up to 3 times for server/network errors
                return failureCount < 3;
            },

            // Exponential backoff
            retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),

            // Refetch on window focus (configurable per query)
            refetchOnWindowFocus: false,
        },
        mutations: {
            // Retry mutations once on network errors only
            retry: (failureCount, error) => {
                const apiError = error as unknown as ApiError;
                return failureCount < 1 && apiError.type === 'network';
            },
        },
    },
});
