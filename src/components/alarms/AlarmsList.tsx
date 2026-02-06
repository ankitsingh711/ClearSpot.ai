import React, { useState, useCallback } from 'react';
import { useWebSocket } from '@/hooks/useWebSocket';
import { ConnectionStatus } from '@/components/common/ConnectionStatus';
import { WS_URL } from '@/api/endpoints';
import type { Alarm, AlarmWebSocketMessage } from '@/types/alarm.types';

export const AlarmsList: React.FC = () => {
    const [alarms, setAlarms] = useState<Alarm[]>([]);
    const [newAlarmIds, setNewAlarmIds] = useState<Set<string>>(new Set());

    const handleMessage = useCallback((message: AlarmWebSocketMessage) => {
        if (message.type === 'alarm') {
            const newAlarm = message.data;

            setAlarms((prev) => [newAlarm, ...prev].slice(0, 50)); // Keep last 50 alarms

            // Highlight new alarm
            setNewAlarmIds((prev) => new Set(prev).add(newAlarm.id));

            // Remove highlight after 3 seconds
            setTimeout(() => {
                setNewAlarmIds((prev) => {
                    const next = new Set(prev);
                    next.delete(newAlarm.id);
                    return next;
                });
            }, 3000);
        }
    }, []);

    const { connectionState, reconnect } = useWebSocket<AlarmWebSocketMessage>({
        url: WS_URL,
        onMessage: handleMessage,
        onError: (error) => console.error('WebSocket error:', error),
    });

    const getSeverityColor = (severity: Alarm['severity']) => {
        switch (severity) {
            case 'critical':
                return 'border-l-red-500 bg-red-50';
            case 'warning':
                return 'border-l-yellow-500 bg-yellow-50';
            case 'info':
                return 'border-l-blue-500 bg-blue-50';
        }
    };

    const getSeverityBadge = (severity: Alarm['severity']) => {
        switch (severity) {
            case 'critical':
                return 'bg-red-100 text-red-800';
            case 'warning':
                return 'bg-yellow-100 text-yellow-800';
            case 'info':
                return 'bg-blue-100 text-blue-800';
        }
    };

    return (
        <div className="space-y-4">
            {/* Header with connection status */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Real-time Alarms</h2>
                <ConnectionStatus state={connectionState} onReconnect={reconnect} />
            </div>

            {/* Disconnection warning */}
            {connectionState !== 'connected' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-800">
                        ⚠️ Real-time updates are currently unavailable. Data may be outdated.
                    </p>
                </div>
            )}

            {/* Alarms list */}
            <div className="space-y-2">
                {alarms.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 bg-white border border-gray-200 rounded-lg">
                        <div className="text-4xl mb-2">📡</div>
                        <p className="font-medium">No alarms received yet</p>
                        <p className="text-sm mt-1">Waiting for real-time updates...</p>
                    </div>
                ) : (
                    alarms.map((alarm) => (
                        <div
                            key={alarm.id}
                            className={`
                border-l-4 p-4 rounded-r-lg transition-all duration-300 bg-white
                ${getSeverityColor(alarm.severity)}
                ${newAlarmIds.has(alarm.id) ? 'ring-2 ring-blue-400 scale-[1.01]' : ''}
              `}
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-semibold text-gray-900">{alarm.siteName}</span>
                                        <span
                                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${getSeverityBadge(
                                                alarm.severity
                                            )}`}
                                        >
                                            {alarm.severity.toUpperCase()}
                                        </span>
                                        {newAlarmIds.has(alarm.id) && (
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-medium animate-pulse">
                                                NEW
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-gray-700">{alarm.message}</p>
                                </div>
                                <time className="text-sm text-gray-500 whitespace-nowrap ml-4">
                                    {new Date(alarm.timestamp).toLocaleTimeString()}
                                </time>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
