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
        enabled: true, // Enabled - backend WebSocket server will be running
    });

    const getSeverityConfig = (severity: Alarm['severity']) => {
        switch (severity) {
            case 'critical':
                return {
                    gradient: 'from-red-500 to-rose-500',
                    bg: 'bg-gradient-to-br from-red-50 to-rose-50',
                    border: 'border-red-200',
                    badge: 'bg-red-500 text-white',
                    icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    ),
                };
            case 'warning':
                return {
                    gradient: 'from-amber-500 to-orange-500',
                    bg: 'bg-gradient-to-br from-amber-50 to-orange-50',
                    border: 'border-amber-200',
                    badge: 'bg-amber-500 text-white',
                    icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    ),
                };
            case 'info':
                return {
                    gradient: 'from-blue-500 to-indigo-500',
                    bg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
                    border: 'border-blue-200',
                    badge: 'bg-blue-500 text-white',
                    icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    ),
                };
        }
    };

    return (
        <div className="space-y-6">
            {/* Header with connection status */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                        Real-time Alarms
                    </h2>
                    <p className="text-slate-600 mt-1">Live monitoring and alerts</p>
                </div>
                <ConnectionStatus state={connectionState} onReconnect={reconnect} />
            </div>

            {/* Disconnection warning */}
            {connectionState !== 'connected' && (
                <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-200 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-yellow-900 font-semibold">Real-time updates unavailable</p>
                            <p className="text-yellow-700 text-sm mt-0.5">Attempting to reconnect to the server...</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Alarms list */}
            <div className="space-y-3">
                {alarms.length === 0 ? (
                    <div className="text-center py-16 bg-gradient-to-br from-slate-50 to-gray-50 border-2 border-dashed border-slate-200 rounded-2xl">
                        <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                            <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </div>
                        <p className="text-slate-700 font-semibold text-lg">No alarms received yet</p>
                        <p className="text-slate-500 text-sm mt-2">
                            {connectionState === 'connected'
                                ? 'Waiting for real-time updates from the server...'
                                : 'Connect to start receiving alarms'}
                        </p>
                    </div>
                ) : (
                    alarms.map((alarm) => {
                        const config = getSeverityConfig(alarm.severity);
                        const isNew = newAlarmIds.has(alarm.id);

                        return (
                            <div
                                key={alarm.id}
                                className={`group relative ${config.bg} border-2 ${config.border} rounded-2xl p-5 transition-all duration-500 ${isNew ? 'ring-4 ring-blue-400 ring-opacity-50 scale-[1.02] shadow-xl' : 'hover:shadow-lg'
                                    }`}
                            >
                                {/* Severity indicator */}
                                <div className={`absolute top-0 left-6 right-6 h-1.5 bg-gradient-to-r ${config.gradient} rounded-full shadow-lg`} />

                                <div className="flex items-start gap-4 mt-2">
                                    {/* Icon */}
                                    <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${config.gradient} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                                        {config.icon}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="font-bold text-lg text-slate-900">{alarm.siteName}</span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${config.badge} shadow-sm`}>
                                                    {alarm.severity.toUpperCase()}
                                                </span>
                                                {isNew && (
                                                    <span className="px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-bold animate-pulse shadow-lg shadow-blue-500/50">
                                                        ✨ NEW
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-slate-700 font-medium leading-relaxed">{alarm.message}</p>
                                    </div>

                                    {/* Timestamp */}
                                    <time className="flex-shrink-0 text-sm text-slate-500 font-medium whitespace-nowrap flex items-center gap-1.5">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {new Date(alarm.timestamp).toLocaleTimeString()}
                                    </time>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Stats footer */}
            {alarms.length > 0 && (
                <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-600">
                        Showing <span className="font-bold text-slate-900">{alarms.length}</span> recent alarm{alarms.length !== 1 ? 's' : ''}
                    </p>
                    <button
                        onClick={() => setAlarms([])}
                        className="text-sm text-slate-600 hover:text-slate-900 font-medium hover:underline transition"
                    >
                        Clear all
                    </button>
                </div>
            )}
        </div>
    );
};
