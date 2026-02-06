import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import type { SitesResponse, SitesQueryParams } from '@/types/site.types';
import type { ApiError } from '@/api/types';

export const SITES_QUERY_KEY = 'sites';

export const useSites = (
    params: SitesQueryParams = {},
    options?: Omit<UseQueryOptions<SitesResponse, ApiError>, 'queryKey' | 'queryFn'>
) => {
    return useQuery<SitesResponse, ApiError>({
        queryKey: [SITES_QUERY_KEY, params],
        queryFn: () => apiClient.get<SitesResponse>(ENDPOINTS.SITES.LIST, { params }),

        // Refetch every 30 seconds for real-time feel
        refetchInterval: 30000,

        // Refetch on window focus
        refetchOnWindowFocus: true,

        ...options,
    });
};
