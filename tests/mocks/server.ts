import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { beforeAll, afterEach, afterAll } from 'vitest';

export const handlers = [
    // Mock sites endpoint
    http.get('/api/sites', () => {
        return HttpResponse.json({
            data: [
                {
                    id: '1',
                    name: 'Site Alpha',
                    location: 'New York, NY',
                    status: 'active',
                    lastUpdated: new Date().toISOString(),
                    deviceCount: 42,
                    alarmCount: 3,
                },
                {
                    id: '2',
                    name: 'Site Beta',
                    location: 'San Francisco, CA',
                    status: 'maintenance',
                    lastUpdated: new Date().toISOString(),
                    deviceCount: 28,
                    alarmCount: 1,
                },
            ],
            meta: {
                page: 1,
                limit: 10,
                total: 2,
                totalPages: 1,
            },
        });
    }),
];

export const server = setupServer(...handlers);

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

// Reset handlers after each test
afterEach(() => server.resetHandlers());

// Clean up after all tests
afterAll(() => server.close());
