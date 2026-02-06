import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
    origin: '*',
    credentials: true,
}));
app.use(express.json());

// Sample data
const sites = [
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

// Routes
app.get('/api/sites', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedSites = sites.slice(startIndex, endIndex);

    // Update lastUpdated timestamps to be current
    const updatedSites = paginatedSites.map(site => ({
        ...site,
        lastUpdated: new Date().toISOString(),
    }));

    res.json({
        data: updatedSites,
        meta: {
            page,
            limit,
            total: sites.length,
            totalPages: Math.ceil(sites.length / limit),
        },
    });
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Create HTTP server
const server = createServer(app);

// WebSocket Server
const wss = new WebSocketServer({
    server,
    path: '/ws'
});

const alarmSeverities = ['critical', 'warning', 'info'];
const alarmMessages = [
    'Temperature threshold exceeded',
    'Device offline detected',
    'Network connectivity issue',
    'Power supply fluctuation',
    'Unauthorized access attempt',
    'Sensor reading anomaly',
    'Maintenance required',
    'System update available',
];

wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    // Send welcome message
    ws.send(JSON.stringify({
        type: 'connection',
        message: 'Connected to ClearSpot.ai WebSocket server',
    }));

    // Send random alarm every 5-10 seconds
    const sendRandomAlarm = () => {
        const randomSite = sites[Math.floor(Math.random() * sites.length)];
        const randomSeverity = alarmSeverities[Math.floor(Math.random() * alarmSeverities.length)];
        const randomMessage = alarmMessages[Math.floor(Math.random() * alarmMessages.length)];

        const alarm = {
            type: 'alarm',
            data: {
                id: Date.now().toString(),
                siteId: randomSite.id,
                siteName: randomSite.name,
                severity: randomSeverity,
                message: randomMessage,
                timestamp: new Date().toISOString(),
            },
        };

        if (ws.readyState === ws.OPEN) {
            ws.send(JSON.stringify(alarm));
            console.log(`Sent alarm: ${randomSeverity} from ${randomSite.name}`);
        }
    };

    // Send first alarm after 2 seconds
    const firstAlarmTimeout = setTimeout(sendRandomAlarm, 2000);

    // Then send alarms every 5-10 seconds
    const alarmInterval = setInterval(() => {
        sendRandomAlarm();
    }, Math.random() * 5000 + 5000); // Random between 5-10 seconds

    ws.on('close', () => {
        console.log('WebSocket client disconnected');
        clearTimeout(firstAlarmTimeout);
        clearInterval(alarmInterval);
    });

    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`
🚀 ClearSpot.ai Backend Server Running!

  📡 API Server: http://localhost:${PORT}
  🔌 WebSocket:  ws://localhost:${PORT}/ws
  
  📊 Endpoints:
     GET /api/sites - List all sites with pagination
     GET /health    - Server health check
     
  🌐 WebSocket:
     Sends random alarms every 5-10 seconds
      
Press Ctrl+C to stop
  `);
});
