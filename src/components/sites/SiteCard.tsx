import React from 'react';
import type { Site } from '@/types/site.types';

interface SiteCardProps {
    site: Site;
}

export const SiteCard: React.FC<SiteCardProps> = ({ site }) => {
    const statusColors = {
        active: 'bg-green-100 text-green-800',
        inactive: 'bg-gray-100 text-gray-800',
        maintenance: 'bg-yellow-100 text-yellow-800',
    };

    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="font-semibold text-lg text-gray-900">{site.name}</h3>
                    <p className="text-sm text-gray-600">{site.location}</p>
                </div>
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[site.status]}`}
                >
                    {site.status}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">Devices</p>
                    <p className="text-lg font-semibold text-gray-900">{site.deviceCount}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Alarms</p>
                    <p className="text-lg font-semibold text-gray-900">{site.alarmCount}</p>
                </div>
            </div>

            <p className="text-xs text-gray-500 mt-3">
                Last updated: {new Date(site.lastUpdated).toLocaleString()}
            </p>
        </div>
    );
};
