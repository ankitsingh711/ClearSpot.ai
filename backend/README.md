# Backend Server

Simple Express + WebSocket backend for ClearSpot.ai frontend.

## Setup

```bash
cd backend
npm install
```

## Run

```bash
npm start
```

Or with auto-reload:
```bash
npm run dev
```

## Endpoints

### GET /api/sites
Returns paginated list of sites.

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response:**
```json
{
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 12,
    "totalPages": 2
  }
}
```

### WebSocket: ws://localhost:3000/ws
Sends random alarm messages every 5-10 seconds.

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
    "timestamp": "ISO8601"
  }
}
```
