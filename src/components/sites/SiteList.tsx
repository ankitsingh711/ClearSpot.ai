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
            <div className="flex flex-col items-center justify-center min-h-[500px]">
                <LoadingSpinner size="large" />
                <p className="mt-4 text-slate-600 font-medium">Loading sites...</p>
                <p className="text-sm text-slate-400 mt-1">Please wait while we fetch your data</p>
            </div>
        );
    }

    // Error state
    if (isError && error) {
        return (
            <div className="bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-8 text-center">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <h3 className="text-red-900 font-bold text-xl mb-2">Failed to Load Sites</h3>
                <p className="text-red-700 mb-6 max-w-md mx-auto">{getUserFriendlyMessage(error)}</p>
                <button
                    onClick={() => refetch()}
                    className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-200"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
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
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                        Sites Overview
                    </h2>
                    <p className="text-slate-600 mt-1">Manage and monitor your locations</p>
                </div>
                <button
                    onClick={() => refetch()}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200"
                >
                    <svg
                        className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh
                </button>
            </div>

            {/* Sites grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sites.map((site) => (
                    <SiteCard key={site.id} site={site} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <p className="text-sm font-medium text-slate-600">
                    Showing <span className="text-slate-900 font-bold">{(meta.page - 1) * meta.limit + 1}</span> to{' '}
                    <span className="text-slate-900 font-bold">{Math.min(meta.page * meta.limit, meta.total)}</span> of{' '}
                    <span className="text-slate-900 font-bold">{meta.total}</span> sites
                </p>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setParams((p) => ({ ...p, page: p.page! - 1 }))}
                        disabled={meta.page === 1}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-slate-200 rounded-lg font-medium text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all duration-200"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Previous
                    </button>

                    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-bold shadow-lg shadow-blue-500/30">
                        <span>Page {meta.page}</span>
                        <span className="text-blue-200">of</span>
                        <span>{meta.totalPages}</span>
                    </div>

                    <button
                        onClick={() => setParams((p) => ({ ...p, page: p.page! + 1 }))}
                        disabled={meta.page === meta.totalPages}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-slate-200 rounded-lg font-medium text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all duration-200"
                    >
                        Next
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};
