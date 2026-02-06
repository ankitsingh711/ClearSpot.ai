# Running ClearSpot.ai Full Stack

## Quick Start

You need to run **TWO servers** in separate terminals:

### Terminal 1: Backend Server
```bash
cd backend
npm start
```

You should see:
```
🚀 ClearSpot.ai Backend Server Running!
  📡 API Server: http://localhost:3001
  🔌 WebSocket:  ws://localhost:3001/ws
```

### Terminal 2: Frontend Server
```bash
# In the root directory
npm run dev
```

You should see:
```
VITE v7.3.1  ready in XXXms
➜  Local:   http://localhost:5174/
```

## What You'll See

1. **No Demo Banner** - Demo mode is disabled
2. **Sites Loading** - Real data from backend API
3. **Real-time Alarms** - WebSocket sending alarms every 5-10 seconds
4. **Connection Status** - Green "Live" badge when connected
5. **Auto-refresh** - Sites list refreshes every 30 seconds

## Testing

### Test the API
```bash
curl http://localhost:3001/api/sites?page=1&limit=5
```

### Test WebSocket
Use `wscat` or browser console:
```bash
npm install -g wscat
wscat -c ws://localhost:3001/ws
```

## Troubleshooting

### "Address already in use" error
If port 3001 is busy, change it in:
1. `backend/server.js` - Update `PORT` constant
2. `.env` - Update `VITE_API_BASE_URL` and `VITE_WS_URL`

### Sites not loading
1. Check backend is running: `http://localhost:3001/health`
2. Check browser console for CORS errors
3. Verify `.env` has `VITE_DEMO_MODE=false`

### WebSocket not connecting
1. Check backend logs for "WebSocket client connected"
2. Check browser console for WebSocket errors
3. Verify URL in `.env` matches backend port

### Frontend not updating
After changing `.env`, restart the frontend server:
```bash
# Ctrl+C to stop
npm run dev
```

## Switching Back to Demo Mode

Edit `.env`:
```env
VITE_DEMO_MODE=true
```

Then restart frontend. Backend not needed in demo mode.
