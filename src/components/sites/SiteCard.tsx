import React from 'react';
import type { Site } from '@/types/site.types';

interface SiteCardProps {
    site: Site;
}

export const SiteCard: React.FC<SiteCardProps> = ({ site }) => {
    const statusConfig = {
        active: {
            badge: 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20',
            dot: 'bg-emerald-500',
            glow: 'shadow-emerald-500/20',
        },
        inactive: {
            badge: 'bg-slate-500/10 text-slate-700 border border-slate-500/20',
            dot: 'bg-slate-500',
            glow: 'shadow-slate-500/20',
        },
        maintenance: {
            badge: 'bg-amber-500/10 text-amber-700 border border-amber-500/20',
            dot: 'bg-amber-500',
            glow: 'shadow-amber-500/20',
        },
    };

    const config = statusConfig[site.status];

    return (
        <div className="group relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-300 transition-all duration-300 hover:-translate-y-1">
            {/* Status indicator line */}
            <div className={`absolute top-0 left-6 right-6 h-1 ${config.glow} rounded-full bg-gradient-to-r ${site.status === 'active' ? 'from-emerald-400 to-teal-400' : site.status === 'maintenance' ? 'from-amber-400 to-orange-400' : 'from-slate-300 to-slate-400'}`} />

            {/* Header */}
            <div className="flex items-start justify-between mb-4 mt-2">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-xl text-slate-900 group-hover:text-slate-700 transition">
                            {site.name}
                        </h3>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                        <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <p className="text-sm font-medium">{site.location}</p>
                    </div>
                </div>

                {/* Status badge */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${config.badge}`}>
                    <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
                    {site.status.toUpperCase()}
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Devices */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Devices</p>
                        <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{site.deviceCount}</p>
                </div>

                {/* Alarms */}
                <div className={`rounded-xl p-4 border ${site.alarmCount > 0 ? 'bg-gradient-to-br from-red-50 to-rose-50 border-red-100' : 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-100'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <p className={`text-xs font-semibold uppercase tracking-wider ${site.alarmCount > 0 ? 'text-red-600' : 'text-slate-500'}`}>
                            Alarms
                        </p>
                        <svg className={`w-5 h-5 ${site.alarmCount > 0 ? 'text-red-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{site.alarmCount}</p>
                </div>
            </div>

            {/* Footer */}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-3 border-t border-slate-100">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Updated {new Date(site.lastUpdated).toLocaleTimeString()}</span>
            </div>
        </div>
    );
};
