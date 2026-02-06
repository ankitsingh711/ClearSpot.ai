import { useEffect, useRef, useState, useCallback } from 'react';
import { getToken } from '@/utils/token';

export type ConnectionState = 'connecting' | 'connected' | 'disconnected' | 'error';

interface UseWebSocketOptions<T> {
    url: string;
    onMessage: (data: T) => void;
    onError?: (error: Event) => void;
    reconnectAttempts?: number;
    reconnectInterval?: number;
    shouldReconnect?: boolean;
    enabled?: boolean; // Add flag to conditionally enable WebSocket
}

export function useWebSocket<T = unknown>({
    url,
    onMessage,
    onError,
    reconnectAttempts = 5,
    reconnectInterval = 1000,
    shouldReconnect = true,
    enabled = true, // Default to true for backward compatibility
}: UseWebSocketOptions<T>) {
    const [connectionState, setConnectionState] = useState<ConnectionState>('disconnected');
    const wsRef = useRef<WebSocket | null>(null);
    const reconnectAttemptsRef = useRef(0);
    const reconnectTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

    const disconnect = useCallback(() => {
        if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
        }
        if (wsRef.current) {
            wsRef.current.close();
            wsRef.current = null;
        }
        setConnectionState('disconnected');
    }, []);

    const connect = useCallback(() => {
        // Don't connect if disabled
        if (!enabled) {
            return;
        }

        try {
            setConnectionState('connecting');

            // Attach JWT token to WebSocket URL
            const token = getToken();
            const wsUrl = token ? `${url}?token=${token}` : url;

            const ws = new WebSocket(wsUrl);

            ws.onopen = () => {
                // eslint-disable-next-line no-console
                console.log('[WebSocket] Connected');
                setConnectionState('connected');
                reconnectAttemptsRef.current = 0; // Reset retry counter
            };

            ws.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data) as T;
                    onMessage(data);
                } catch (error) {
                    // eslint-disable-next-line no-console
                    console.error('[WebSocket] Failed to parse message:', error);
                }
            };

            ws.onerror = (error) => {
                // eslint-disable-next-line no-console
                console.error('[WebSocket] Error:', error);
                setConnectionState('error');
                onError?.(error);
            };

            ws.onclose = (event) => {
                // eslint-disable-next-line no-console
                console.log('[WebSocket] Closed:', event.code, event.reason);
                setConnectionState('disconnected');

                // Attempt reconnect with exponential backoff
                if (shouldReconnect && reconnectAttemptsRef.current < reconnectAttempts) {
                    const delay = reconnectInterval * Math.pow(2, reconnectAttemptsRef.current);
                    // eslint-disable-next-line no-console
                    console.log(`[WebSocket] Reconnecting in ${delay}ms...`);

                    reconnectTimeoutRef.current = setTimeout(() => {
                        reconnectAttemptsRef.current++;
                        connect();
                    }, delay);
                } else if (reconnectAttemptsRef.current >= reconnectAttempts) {
                    // eslint-disable-next-line no-console
                    console.error('[WebSocket] Max reconnection attempts reached');
                }
            };

            wsRef.current = ws;
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error('[WebSocket] Connection error:', error);
            setConnectionState('error');
        }
    }, [url, onMessage, onError, reconnectAttempts, reconnectInterval, shouldReconnect, enabled]);

    const sendMessage = useCallback((data: unknown) => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify(data));
        } else {
            // eslint-disable-next-line no-console
            console.warn('[WebSocket] Cannot send message, connection not open');
        }
    }, []);

    useEffect(() => {
        if (enabled) {
            connect();
        }
        return () => {
            disconnect();
        };
        // We only want to run this once on mount and when enabled changes
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled]);

    return {
        connectionState,
        sendMessage,
        reconnect: connect,
        disconnect,
    };
}
