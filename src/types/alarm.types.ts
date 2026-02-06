export interface Alarm {
    id: string;
    siteId: string;
    siteName: string;
    severity: 'critical' | 'warning' | 'info';
    message: string;
    timestamp: string;
}

export interface AlarmWebSocketMessage {
    type: 'alarm';
    data: Alarm;
}
