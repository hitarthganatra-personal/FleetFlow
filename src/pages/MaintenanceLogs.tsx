import React, { useState } from 'react';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import { Wrench, PlusCircle } from 'lucide-react';

const mockLogs = [
    { id: 'LOG-001', vehicle: 'Van-05', type: 'Oil Change', vendor: 'QuickFix Auto', date: '2026-02-15', cost: '₹2,500', status: 'Closed' },
    { id: 'LOG-002', vehicle: 'Bike-12', type: 'Tire Replacement', vendor: 'City Tires', date: '2026-02-20', cost: '₹1,200', status: 'Closed' },
    { id: 'LOG-003', vehicle: 'Truck-02', type: 'Engine Repair', vendor: 'HeavyDuty Mechanics', date: '2026-02-21', cost: '₹18,000', status: 'Open' },
];

export default function MaintenanceLogs() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const columns = [
        { key: 'id', header: 'Log ID', render: (row: any) => <span className="font-mono text-gray-500">{row.id}</span> },
        { key: 'vehicle', header: 'Vehicle' },
        { key: 'type', header: 'Service / Issue Type' },
        { key: 'vendor', header: 'Technician / Vendor' },
        { key: 'date', header: 'Date' },
        { key: 'cost', header: 'Cost (Est.)' },
        {
            key: 'status', header: 'Status', render: (row: any) => (
                <span className={`px-2 py-1 rounded text-xs font-semibold ${row.status === 'Open' ? 'bg-danger/10 text-danger' : 'bg-gray-100 text-gray-600'}`}>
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
                        <Wrench size={24} className="mr-3 text-warning" />
                        Maintenance & Service
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Track vehicle health events that affect availability.</p>
                </div>
                <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="bg-white border border-gray-300 hover:bg-gray-50 text-dark px-4 py-2 rounded-md font-medium text-sm flex items-center transition-colors shadow-sm"
                >
                    <PlusCircle size={16} className="mr-2 text-warning" />
                    Log Service
                </button>
            </div>

            <DataTable data={mockLogs} columns={columns} />

            <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Add New Log">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsDrawerOpen(false); }}>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Select Vehicle *</label>
                        <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required>
                            <option value="">-- Select Vehicle --</option>
                            <option value="V-001">Ford Transit (Van-05)</option>
                            <option value="V-002">Tata Ace (Truck-02)</option>
                        </select>
                        <p className="text-xs text-gray-400 mt-1">Logging maintenance sets vehicle to "In Shop"</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Service / Issue Type *</label>
                        <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required>
                            <option value="Oil Change">Oil Change</option>
                            <option value="Tire Replacement">Tire Replacement</option>
                            <option value="Engine Repair">Engine Repair</option>
                            <option value="Brake Service">Brake Service</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Technician / Vendor</label>
                        <input type="text" placeholder="e.g. QuickFix Auto" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Date *</label>
                            <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Cost (₹)</label>
                            <input type="number" placeholder="2500" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Description</label>
                        <textarea rows={3} placeholder="Notes..." className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"></textarea>
                    </div>

                    <div className="pt-4 flex space-x-3">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 text-dark rounded-md hover:bg-gray-50 text-sm font-medium transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 text-sm font-medium transition-colors">
                            Save Log
                        </button>
                    </div>
                </form>
            </Drawer>
        </div>
    );
}
