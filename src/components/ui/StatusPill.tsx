import React from 'react';

type StatusType = 'Available' | 'On Trip' | 'In Shop' | 'Retired' | 'Suspended';

const statusConfig: Record<StatusType, { bg: string; text: string }> = {
    'Available': { bg: 'bg-[#D5F5E3]', text: 'text-[#1E8449]' },
    'On Trip': { bg: 'bg-[#D6EAF8]', text: 'text-[#1A5276]' },
    'In Shop': { bg: 'bg-[#FDEBD0]', text: 'text-[#784212]' },
    'Retired': { bg: 'bg-[#EAECEE]', text: 'text-[#717D7E]' },
    'Suspended': { bg: 'bg-[#FADBD8]', text: 'text-[#922B21]' },
};

export default function StatusPill({ status }: { status: StatusType | string }) {
    const config = statusConfig[status as StatusType] || statusConfig['Retired'];

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${config.bg} ${config.text}`}>
            {status}
        </span>
    );
}
