# WebSocket Configuration

## Current Status: DISABLED

The WebSocket connection for real-time alarms is **disabled by default** because there is no backend server running.

## Why is it disabled?

To prevent infinite reconnection attempts and console errors when no WebSocket server is available at `ws://localhost:3000/ws`.

## How to enable WebSocket?

### Step 1: Start your backend WebSocket server

Make sure your backend is running and serving WebSocket connections at:
- `ws://localhost:3000/ws` (default)
- Or update `VITE_WS_URL` in your `.env` file

### Step 2: Enable in the code

In `src/components/alarms/AlarmsList.tsx`, change:

```typescript
const { connectionState, reconnect } = useWebSocket<AlarmWebSocketMessage>({
  url: WS_URL,
  onMessage: handleMessage,
  onError: (error) => console.error('WebSocket error:', error),
  enabled: false, // ← Change this to true
});
```

To:

```typescript
const { connectionState, reconnect } = useWebSocket<AlarmWebSocketMessage>({
  url: WS_URL,
  onMessage: handleMessage,
  onError: (error) => console.error('WebSocket error:', error),
  enabled: true, // ← Enabled!
});
```

## WebSocket Implementation Features

Even though it's disabled by default, the implementation includes:

✅ **Automatic Reconnection** - Exponential backoff (1s, 2s, 4s, 8s, 16s)  
✅ **Connection State Tracking** - connecting, connected, disconnected, error  
✅ **JWT Token Support** - Automatically attaches token to WS URL  
✅ **Safe JSON Parsing** - Handles malformed messages gracefully  
✅ **Max Retry Limit** - Stops after 5 failed attempts  
✅ **Visual Indicators** - Connection status badge in UI  
✅ **Graceful Degradation** - Shows helpful message when disconnected  

## Testing WebSocket with Mock Server

If you want to test the WebSocket functionality without a full backend, you can use `wscat`:

```bash
# Install wscat
npm install -g wscat

# Start a WebSocket echo server
wscat -l 3000 -p /ws

# Then enable WebSocket in the code
```

Or use this simple Node.js server:

```javascript
// ws-server.js
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3000, path: '/ws' });

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  // Send a test alarm every 5 seconds
  const interval = setInterval(() => {
    ws.send(JSON.stringify({
      type: 'alarm',
      data: {
        id: Date.now().toString(),
        siteId: '1',
        siteName: 'Test Site',
        severity: 'warning',
        message: 'Test alarm message',
        timestamp: new Date().toISOString()
      }
    }));
  }, 5000);

  ws.on('close', () => {
    console.log('Client disconnected');
    clearInterval(interval);
  });
});

console.log('WebSocket server running on ws://localhost:3000/ws');
```

Run it with: `node ws-server.js`

## Message Format

The WebSocket expects messages in this format:

```typescript
{
  type: 'alarm',
  data: {
    id: string;
    siteId: string;
    siteName: string;
    severity: 'critical' | 'warning' | 'info';
    message: string;
    timestamp: string; // ISO 8601 format
  }
}
```

## Environmental Variables

Update `.env` to point to your WebSocket server:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws  # ← Update this
```
