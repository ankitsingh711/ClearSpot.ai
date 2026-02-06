import React from 'react';
import type { ConnectionState } from '@/hooks/useWebSocket';

interface ConnectionStatusProps {
    state: ConnectionState;
    onReconnect: () => void;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ state, onReconnect }) => {
    const config = {
        connecting: {
            color: 'bg-amber-500',
            bgColor: 'bg-amber-50',
            borderColor: 'border-amber-200',
            textColor: 'text-amber-700',
            label: 'Connecting...',
            showButton: false,
            glow: 'shadow-amber-500/30',
        },
        connected: {
            color: 'bg-emerald-500',
            bgColor: 'bg-emerald-50',
            borderColor: 'border-emerald-200',
            textColor: 'text-emerald-700',
            label: 'Live',
            showButton: false,
            glow: 'shadow-emerald-500/30',
        },
        disconnected: {
            color: 'bg-slate-400',
            bgColor: 'bg-slate-50',
            borderColor: 'border-slate-200',
            textColor: 'text-slate-700',
            label: 'Disconnected',
            showButton: true,
            glow: 'shadow-slate-500/20',
        },
        error: {
            color: 'bg-red-500',
            bgColor: 'bg-red-50',
            borderColor: 'border-red-200',
            textColor: 'text-red-700',
            label: 'Error',
            showButton: true,
            glow: 'shadow-red-500/30',
        },
    };

    const currentConfig = config[state];

    return (
        <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border-2 ${currentConfig.borderColor} ${currentConfig.bgColor} shadow-lg ${currentConfig.glow}`}>
            <div className="flex items-center gap-2">
                <span className={`relative flex h-3 w-3`}>
                    {state === 'connecting' && (
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${currentConfig.color} opacity-75`} />
                    )}
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${currentConfig.color} ${state === 'connected' ? 'animate-pulse' : ''}`} />
                </span>
                <span className={`text-sm font-bold ${currentConfig.textColor}`}>{currentConfig.label}</span>
            </div>

            {currentConfig.showButton && (
                <button
                    onClick={onReconnect}
                    className="ml-2 px-3 py-1 bg-white rounded-full text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-300 transition-all duration-200 hover:shadow-md"
                >
                    Reconnect
                </button>
            )}
        </div>
    );
};
