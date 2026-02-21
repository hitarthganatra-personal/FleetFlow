import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

type Column<T> = {
    key: keyof T | string;
    header: string;
    render?: (row: T) => React.ReactNode;
};

type DataTableProps<T> = {
    data: T[];
    columns: Column<T>[];
    onSort?: (key: string) => void;
    sortKey?: string;
    sortDir?: 'asc' | 'desc';
};

export default function DataTable<T extends Record<string, any>>({
    data,
    columns,
    onSort,
    sortKey,
    sortDir
}: DataTableProps<T>) {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-primary text-white text-[13px] font-semibold tracking-wide uppercase border-b border-primary-light">
                            {columns.map((col, idx) => (
                                <th
                                    key={String(col.key) + idx}
                                    className={`px-6 py-4 whitespace-nowrap ${onSort ? 'cursor-pointer hover:bg-primary-light' : ''}`}
                                    onClick={() => onSort && onSort(String(col.key))}
                                >
                                    <div className="flex items-center space-x-1">
                                        <span>{col.header}</span>
                                        {onSort && sortKey === col.key && (
                                            sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="text-[13px] text-dark divide-y divide-gray-100">
                        {data.map((row, rowIndex) => (
                            <tr
                                key={rowIndex}
                                className={`group transition-colors hover:bg-[#EBF5FB] ${rowIndex % 2 !== 0 ? 'bg-[#F2F4F7]' : 'bg-white'}`}
                            >
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                                        {col.render ? col.render(row) : row[col.key as keyof T]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-8 text-center text-gray-400">
                                    No records found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Basic Pagination Shell */}
            <div className="px-6 py-3 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500 bg-gray-50">
                <div>Showing 1 to {data.length} entries</div>
                <div className="space-x-2">
                    <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100 disabled:opacity-50" disabled>Next</button>
                </div>
            </div>
        </div>
    );
}
