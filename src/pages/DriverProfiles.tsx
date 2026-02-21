import React, { useState } from 'react';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import { Users, ShieldAlert } from 'lucide-react';

const mockDrivers = [
    { id: 'D-01', name: 'Alex Mathers', license: 'DL-1992-001', expiry: '2027-05-12', trips: 142, completion: '98%', score: 9.5, status: 'On Duty' },
    { id: 'D-02', name: 'Sarah Khan', license: 'DL-1988-042', expiry: '2026-03-01', trips: 310, completion: '99%', score: 9.8, status: 'On Duty', warning: true },
    { id: 'D-03', name: 'John Doe', license: 'DL-1995-1A', expiry: '2025-12-10', trips: 45, completion: '100%', score: 8.0, status: 'Suspended' },
    { id: 'D-04', name: 'Mike Tyson', license: 'DL-2001-XYZ', expiry: '2026-08-20', trips: 18, completion: '90%', score: 6.5, status: 'Off Duty' },
];

export default function DriverProfiles() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const columns = [
        {
            key: 'name', header: 'Name', render: (row: any) => (
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                        {row.name.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <span className="font-medium">{row.name}</span>
                </div>
            )
        },
        { key: 'license', header: 'License No.', render: (row: any) => <span className="font-mono text-gray-500">{row.license}</span> },
        {
            key: 'expiry', header: 'Expiry Date', render: (row: any) => (
                <span className={row.warning ? 'text-warning font-bold flex items-center' : ''}>
                    {row.warning && <ShieldAlert size={14} className="mr-1" />}
                    {row.expiry}
                </span>
            )
        },
        { key: 'trips', header: 'Total Trips' },
        { key: 'completion', header: 'Completion %' },
        {
            key: 'score', header: 'Safety Score (0-10)', render: (row: any) => (
                <div className="flex items-center space-x-2">
                    <span className="font-medium">{row.score}</span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className={`h-full ${row.score > 8 ? 'bg-success' : row.score > 6 ? 'bg-warning' : 'bg-danger'}`} style={{ width: `${row.score * 10}%` }}></div>
                    </div>
                </div>
            )
        },
        {
            key: 'status', header: 'Duty Status', render: (row: any) => (
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${row.status === 'On Duty' ? 'bg-[#D5F5E3] text-[#1E8449]' :
                        row.status === 'Suspended' ? 'bg-[#FADBD8] text-[#922B21]' : 'bg-gray-100 text-gray-500'
                    }`}>
                    {row.status}
                </span>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div>
                    <h1 className="text-xl font-bold text-primary flex items-center">
                        <Users size={24} className="mr-3 text-accent" />
                        Driver Performance Profiles
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Manage personnel, track safety scores, and monitor compliance.</p>
                </div>
                <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center transition-colors shadow-sm"
                >
                    Add Driver
                </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-4 rounded-md flex items-start text-warning mb-4 shadow-sm">
                <ShieldAlert className="mr-3 flex-shrink-0 mt-0.5" size={20} />
                <div>
                    <h3 className="text-sm font-bold text-amber-800">License Expiry Warning</h3>
                    <p className="text-sm text-amber-700 mt-1">1 driver has a license expiring within the next 30 days. Please review.</p>
                </div>
            </div>

            <DataTable data={mockDrivers} columns={columns} />

            <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Add Driver Performance Profile">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsDrawerOpen(false); }}>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Driver Name *</label>
                        <input type="text" placeholder="Full name" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">License No. *</label>
                        <input type="text" placeholder="e.g. DL-2023-XYZ" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Expiry Date *</label>
                        <input type="date" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Vehicle Clearances</label>
                        <div className="space-y-2 mt-2">
                            <label className="flex items-center"><input type="checkbox" className="mr-2" /> Van</label>
                            <label className="flex items-center"><input type="checkbox" className="mr-2" /> Truck</label>
                            <label className="flex items-center"><input type="checkbox" className="mr-2" /> Bike</label>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Phone</label>
                        <input type="tel" placeholder="+91..." className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>
                    <div className="pt-4 flex space-x-3">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 text-dark rounded-md hover:bg-gray-50 text-sm font-medium transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 text-sm font-medium transition-colors">
                            Save Driver
                        </button>
                    </div>
                </form>
            </Drawer>
        </div>
    );
}
