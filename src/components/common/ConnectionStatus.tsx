import React from 'react';
import type { ConnectionState } from '@/hooks/useWebSocket';

interface ConnectionStatusProps {
    state: ConnectionState;
    onReconnect?: () => void;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ state, onReconnect }) => {
    const statusConfig = {
        connecting: { color: 'bg-yellow-500', label: 'Connecting...', pulse: true },
        connected: { color: 'bg-green-500', label: 'Live', pulse: false },
        disconnected: { color: 'bg-gray-500', label: 'Disconnected', pulse: false },
        error: { color: 'bg-red-500', label: 'Error', pulse: false },
    };

    const { color, label, pulse } = statusConfig[state];

    return (
        <div className="flex items-center gap-2 text-sm">
            <div className="relative">
                <div className={`w-2 h-2 rounded-full ${color}`} />
                {pulse && (
                    <div className={`absolute inset-0 w-2 h-2 rounded-full ${color} animate-ping`} />
                )}
            </div>
            <span className="font-medium">{label}</span>
            {state === 'disconnected' && onReconnect && (
                <button
                    onClick={onReconnect}
                    className="ml-2 text-blue-600 hover:underline text-xs"
                >
                    Reconnect
                </button>
            )}
        </div>
    );
};
