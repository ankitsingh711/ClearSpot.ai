export interface Site {
    id: string;
    name: string;
    location: string;
    status: 'active' | 'inactive' | 'maintenance';
    lastUpdated: string;
    deviceCount: number;
    alarmCount: number;
}

export interface SitesResponse {
    data: Site[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface SitesQueryParams {
    page?: number;
    limit?: number;
    search?: string;
    status?: Site['status'];
}
