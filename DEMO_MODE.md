# Demo Mode Setup

## 🎨 Current Status: DEMO MODE ENABLED

The application is currently running in **demo mode** with mock data. This allows you to explore the full functionality without needing a backend server.

## What's Working in Demo Mode?

✅ **Sites List** - 12 mock sites with pagination  
✅ **Loading States** - Simulated 500ms API delay  
✅ **Error Handling** - All error boundaries active  
✅ **Pagination** - Navigate through pages  
✅ **Refresh** - Refetch button works  
✅ **Auto-Refresh** - Every 30 seconds  
✅ **React Query** - Full caching & state management  

⚠️ **WebSocket/Alarms** - Disabled (no real-time updates)  
⚠️ **Mutations** - Not implemented (read-only demo)  

## Switching to Production Mode

### Step 1: Start Your Backend

Make sure your backend APIs are running at:
- `http://localhost:3000/api/sites` - Sites endpoint
- `ws://localhost:3000/ws` - WebSocket for alarms (optional)

### Step 2: Update Environment Variables

Edit `.env` file:

```env
# Disable demo mode to use real backend
VITE_DEMO_MODE=false

# Backend endpoints
VITE_API_BASE_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws
```

### Step 3: Enable WebSocket (Optional)

If you have a WebSocket server, enable it in `src/components/alarms/AlarmsList.tsx`:

```typescript
const { connectionState, reconnect } = useWebSocket<AlarmWebSocketMessage>({
  url: WS_URL,
  onMessage: handleMessage,
  onError: (error) => console.error('WebSocket error:', error),
  enabled: true, // ← Change to true
});
```

### Step 4: Restart Development Server

```bash
# Stop the current dev server (Ctrl+C)
npm run dev
```

## Backend API Requirements

Your backend should implement these endpoints:

### GET /api/sites
```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "location": "string",
      "status": "active" | "inactive" | "maintenance",
      "lastUpdated": "ISO8601 datetime",
      "deviceCount": number,
      "alarmCount": number
    }
  ],
  "meta": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  }
}
```

**Query Parameters:**
- `page` (number, optional) - Page number (default: 1)
- `limit` (number, optional) - Items per page (default: 10)

### WebSocket: ws://localhost:3000/ws

**Message Format:**
```json
{
  "type": "alarm",
  "data": {
    "id": "string",
    "siteId": "string",
    "siteName": "string",
    "severity": "critical" | "warning" | "info",
    "message": "string",
    "timestamp": "ISO8601 datetime"
  }
}
```

## Mock Data Details

The demo includes:
- **12 mock sites** across different US locations
- Various statuses (active, inactive, maintenance)
- Different device and alarm counts
- Realistic timestamps (recent updates)
- **Pagination** - 9 items per page by default

See `src/mocks/sites.ts` for the full mock dataset.

## Testing Without a Backend

### Option 1: Use Demo Mode (Current)
```env
VITE_DEMO_MODE=true
```

### Option 2: Use MSW for API Mocking

The project includes MSW (Mock Service Worker) for testing. You can extend the test mocks to intercept production requests:

```typescript
// src/mocks/browser.ts
import { setupWorker } from 'msw/browser';
import { handlers } from '../tests/mocks/server';

export const worker = setupWorker(...handlers);

// In main.tsx
if (import.meta.env.DEV) {
  import('./mocks/browser').then(({ worker }) => {
    worker.start();
  });
}
```

### Option 3: Quick Mock Backend with JSON Server

```bash
# Install JSON Server
npm install -g json-server

# Create db.json with mock data
echo '{
  "sites": [
    {
      "id": "1",
      "name": "Site 1",
      "location": "NYC",
      "status": "active",
      "lastUpdated": "2024-02-07T00:00:00Z",
      "deviceCount": 42,
      "alarmCount": 3
    }
  ]
}' > db.json

# Start server
json-server --watch db.json --port 3000 --routes routes.json
```

## Environment Variables Reference

| Variable | Description | Demo Value | Production Value |
|----------|-------------|------------|------------------|
| `VITE_DEMO_MODE` | Enable mock data | `true` | `false` |
| `VITE_API_BASE_URL` | Backend API base URL | N/A | `http://localhost:3000/api` |
| `VITE_WS_URL` | WebSocket URL | N/A | `ws://localhost:3000/ws` |

## Troubleshooting

### Issue: Sites not loading
- **Demo Mode**: Check console for errors, mock data should load
- **Production Mode**: Verify backend is running and accessible

### Issue: 404 Errors
- **Solution**: Enable demo mode or start your backend server

### Issue: WebSocket errors
- **Solution**: Either enable demo mode OR start WebSocket server OR keep it disabled

### Issue: Changes to .env not working
- **Solution**: Restart the Vite dev server (Vite caches env vars)

## How It Works

The `useSites` hook checks the `VITE_DEMO_MODE` environment variable:

```typescript
const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

queryFn: async () => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate delay
    return getMockSitesResponse(params.page, params.limit);
  }
  return apiClient.get<SitesResponse>(ENDPOINTS.SITES.LIST, { params });
}
```

This allows seamless switching between mock and real data without code changes!
