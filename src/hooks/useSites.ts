import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { SitesResponse, SitesQueryParams } from '@/types/site.types';
import type { ApiError } from '@/api/types';
import { getMockSitesResponse } from '@/mocks/sites';

export const SITES_QUERY_KEY = 'sites';

const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

export const useSites = (
    params: SitesQueryParams = {},
    options?: Omit<UseQueryOptions<SitesResponse, ApiError>, 'queryKey' | 'queryFn'>
) => {
    return useQuery<SitesResponse, ApiError>({
        queryKey: [SITES_QUERY_KEY, params],
        queryFn: async () => {
            // Use mock data in demo mode
            if (isDemoMode) {
                // Simulate network delay
                await new Promise((resolve) => setTimeout(resolve, 500));
                return getMockSitesResponse(params.page, params.limit);
            }

            // Use real API in production
            return apiClient.get<SitesResponse>(ENDPOINTS.SITES.LIST, { params });
        },

        // Refetch every 30 seconds for real-time feel
        refetchInterval: 30000,

        // Refetch on window focus
        refetchOnWindowFocus: true,

        ...options,
    });
};
