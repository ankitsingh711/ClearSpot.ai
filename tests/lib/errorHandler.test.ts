import { describe, it, expect } from 'vitest';
import { getUserFriendlyMessage, shouldRetry } from '@/lib/errorHandler';
import type { ApiError } from '@/api/types';

describe('errorHandler', () => {
    describe('getUserFriendlyMessage', () => {
        it('should return auth message for auth errors', () => {
            const error: ApiError = {
                status: 401,
                message: 'Unauthorized',
                type: 'auth',
                originalError: null,
            };

            expect(getUserFriendlyMessage(error)).toBe(
                'Your session has expired. Please log in again.'
            );
        });

        it('should return network message for network errors', () => {
            const error: ApiError = {
                status: 0,
                message: 'Network error',
                type: 'network',
                originalError: null,
            };

            expect(getUserFriendlyMessage(error)).toContain('Unable to connect');
        });

        it('should return custom message for 400 errors', () => {
            const error: ApiError = {
                status: 400,
                message: 'Validation failed',
                type: 'client',
                originalError: null,
            };

            expect(getUserFriendlyMessage(error)).toBe('Validation failed');
        });
    });

    describe('shouldRetry', () => {
        it('should retry network errors', () => {
            const error: ApiError = {
                status: 0,
                message: 'Network error',
                type: 'network',
                originalError: null,
            };

            expect(shouldRetry(error)).toBe(true);
        });

        it('should retry server errors', () => {
            const error: ApiError = {
                status: 500,
                message: 'Server error',
                type: 'server',
                originalError: null,
            };

            expect(shouldRetry(error)).toBe(true);
        });

        it('should not retry client errors', () => {
            const error: ApiError = {
                status: 400,
                message: 'Bad request',
                type: 'client',
                originalError: null,
            };

            expect(shouldRetry(error)).toBe(false);
        });
    });
});
