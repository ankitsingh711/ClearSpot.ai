import type { Site, SitesResponse } from '@/types/site.types';

// Mock data for development/demo purposes
export const mockSites: Site[] = [
    {
        id: '1',
        name: 'Downtown Office',
        location: 'New York, NY',
        status: 'active',
        lastUpdated: new Date().toISOString(),
        deviceCount: 42,
        alarmCount: 3,
    },
    {
        id: '2',
        name: 'West Campus',
        location: 'San Francisco, CA',
        status: 'active',
        lastUpdated: new Date(Date.now() - 3600000).toISOString(),
        deviceCount: 28,
        alarmCount: 1,
    },
    {
        id: '3',
        name: 'Manufacturing Plant',
        location: 'Detroit, MI',
        status: 'maintenance',
        lastUpdated: new Date(Date.now() - 7200000).toISOString(),
        deviceCount: 156,
        alarmCount: 8,
    },
    {
        id: '4',
        name: 'Research Lab',
        location: 'Boston, MA',
        status: 'active',
        lastUpdated: new Date(Date.now() - 1800000).toISOString(),
        deviceCount: 64,
        alarmCount: 0,
    },
    {
        id: '5',
        name: 'Data Center Alpha',
        location: 'Austin, TX',
        status: 'active',
        lastUpdated: new Date(Date.now() - 900000).toISOString(),
        deviceCount: 203,
        alarmCount: 12,
    },
    {
        id: '6',
        name: 'South Warehouse',
        location: 'Miami, FL',
        status: 'inactive',
        lastUpdated: new Date(Date.now() - 86400000).toISOString(),
        deviceCount: 15,
        alarmCount: 0,
    },
    {
        id: '7',
        name: 'East Distribution',
        location: 'Philadelphia, PA',
        status: 'active',
        lastUpdated: new Date(Date.now() - 5400000).toISOString(),
        deviceCount: 89,
        alarmCount: 5,
    },
    {
        id: '8',
        name: 'Tech Hub',
        location: 'Seattle, WA',
        status: 'active',
        lastUpdated: new Date(Date.now() - 10800000).toISOString(),
        deviceCount: 112,
        alarmCount: 2,
    },
    {
        id: '9',
        name: 'Production Facility',
        location: 'Chicago, IL',
        status: 'active',
        lastUpdated: new Date(Date.now() - 14400000).toISOString(),
        deviceCount: 178,
        alarmCount: 6,
    },
    {
        id: '10',
        name: 'Regional Office',
        location: 'Denver, CO',
        status: 'maintenance',
        lastUpdated: new Date(Date.now() - 21600000).toISOString(),
        deviceCount: 34,
        alarmCount: 4,
    },
    {
        id: '11',
        name: 'Cloud Operations',
        location: 'Portland, OR',
        status: 'active',
        lastUpdated: new Date(Date.now() - 25200000).toISOString(),
        deviceCount: 95,
        alarmCount: 1,
    },
    {
        id: '12',
        name: 'Support Center',
        location: 'Atlanta, GA',
        status: 'active',
        lastUpdated: new Date(Date.now() - 28800000).toISOString(),
        deviceCount: 56,
        alarmCount: 3,
    },
];

export const getMockSitesResponse = (page = 1, limit = 10): SitesResponse => {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedSites = mockSites.slice(startIndex, endIndex);

    return {
        data: paginatedSites,
        meta: {
            page,
            limit,
            total: mockSites.length,
            totalPages: Math.ceil(mockSites.length / limit),
        },
    };
};
