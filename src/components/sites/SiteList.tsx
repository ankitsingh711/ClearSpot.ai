import React, { useState } from 'react';
import { useSites } from '@/hooks/useSites';
import { SiteCard } from './SiteCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { getUserFriendlyMessage } from '@/lib/errorHandler';
import type { SitesQueryParams } from '@/types/site.types';

export const SiteList: React.FC = () => {
    const [params, setParams] = useState<SitesQueryParams>({
        page: 1,
        limit: 9,
    });

    const { data, isLoading, isError, error, refetch } = useSites(params);

    // Loading state
    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <LoadingSpinner size="large" text="Loading sites..." />
            </div>
        );
    }

    // Error state
    if (isError && error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="text-red-800 font-semibold mb-2">Failed to load sites</h3>
                <p className="text-red-600 mb-4">{getUserFriendlyMessage(error)}</p>
                <button
                    onClick={() => refetch()}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                    Retry
                </button>
            </div>
        );
    }

    // Empty state
    if (!data?.data?.length) {
        return (
            <EmptyState
                title="No sites found"
                description="There are no sites to display at the moment."
                action={{
                    label: 'Refresh',
                    onClick: () => refetch(),
                }}
            />
        );
    }

    const { data: sites, meta } = data;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Sites</h2>
                <button
                    onClick={() => refetch()}
                    className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 transition"
                >
                    Refresh
                </button>
            </div>

            {/* Sites grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sites.map((site) => (
                    <SiteCard key={site.id} site={site} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t pt-4">
                <p className="text-sm text-gray-600">
                    Showing {(meta.page - 1) * meta.limit + 1} to{' '}
                    {Math.min(meta.page * meta.limit, meta.total)} of {meta.total} sites
                </p>

                <div className="flex gap-2">
                    <button
                        onClick={() => setParams((p) => ({ ...p, page: p.page! - 1 }))}
                        disabled={meta.page === 1}
                        className="px-4 py-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                    >
                        Previous
                    </button>
                    <span className="px-4 py-2 border rounded bg-gray-50">
                        Page {meta.page} of {meta.totalPages}
                    </span>
                    <button
                        onClick={() => setParams((p) => ({ ...p, page: p.page! + 1 }))}
                        disabled={meta.page === meta.totalPages}
                        className="px-4 py-2 border rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};
