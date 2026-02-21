import React from 'react';

type InfoCardProps = {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
    trend?: {
        value: string;
        isPositive: boolean;
    };
};

export default function MetricCard({ title, value, icon, trend }: InfoCardProps) {
    return (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
                {icon && <div className="text-accent bg-accent/10 p-2 rounded-md">{icon}</div>}
            </div>
            <div>
                <p className="text-3xl font-bold text-primary">{value}</p>
                {trend && (
                    <div className="mt-2 flex items-center text-sm">
                        <span className={trend.isPositive ? 'text-success' : 'text-danger'}>
                            {trend.isPositive ? '↑' : '↓'} {trend.value}
                        </span>
                        <span className="text-gray-400 ml-2">vs last month</span>
                    </div>
                )}
            </div>
        </div>
    );
}
