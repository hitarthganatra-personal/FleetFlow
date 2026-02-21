import React, { useState } from 'react';
import DataTable from '../components/ui/DataTable';
import StatusPill from '../components/ui/StatusPill';
import Drawer from '../components/ui/Drawer';
import { PlaneTakeoff, Plus } from 'lucide-react';

const mockTrips = [
    { id: 'TRP-1005', fleet: 'Van-05', origin: 'Warehouse A', dest: 'Sector 4', driver: 'Alex M.', status: 'Dispatched', date: '2026-02-21' },
    { id: 'TRP-1006', fleet: 'Truck-02', origin: 'Dock 1', dest: 'City Center', driver: 'Sarah K.', status: 'Completed', date: '2026-02-20' },
    { id: 'TRP-1007', fleet: 'Bike-12', origin: 'Store 3', dest: 'Residential B', driver: 'John D.', status: 'Draft', date: '2026-02-21' },
];

export default function TripDispatcher() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [cargoWeight, setCargoWeight] = useState('');
    const [isOverweight, setIsOverweight] = useState(false);

    // Mock checking capacity logic
    const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setCargoWeight(val);
        if (parseInt(val) > 1000) setIsOverweight(true);
        else setIsOverweight(false);
    };

    const columns = [
        { key: 'id', header: 'Trip ID', render: (row: any) => <span className="font-mono text-accent">{row.id}</span> },
        { key: 'fleet', header: 'Fleet / Vehicle' },
        { key: 'origin', header: 'Origin' },
        { key: 'dest', header: 'Destination' },
        { key: 'driver', header: 'Assigned Driver' },
        { key: 'status', header: 'Status', render: (row: any) => <StatusPill status={row.status} /> },
        { key: 'date', header: 'Created Date' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div>
                    <h1 className="text-xl font-bold text-primary flex items-center">
                        <PlaneTakeoff size={24} className="mr-3 text-accent" />
                        Trip Dispatcher
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Manage the lifecycle of all active and pending deliveries.</p>
                </div>
                <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center transition-colors shadow-sm"
                >
                    <Plus size={16} className="mr-2" />
                    Create New Trip
                </button>
            </div>

            <DataTable data={mockTrips} columns={columns} />

            <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Create New Trip">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (!isOverweight) setIsDrawerOpen(false); }}>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Select Vehicle (Fleet) *</label>
                        <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required>
                            <option value="">-- Select Available Vehicle --</option>
                            <option value="V-001">Ford Transit (Van-05) - Cap: 1000kg</option>
                            <option value="V-005">Maruti Suzuki Eeco - Cap: 800kg</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Cargo Weight (kg) *</label>
                        <input
                            type="number"
                            placeholder="e.g. 450"
                            className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 ${isOverweight ? 'border-danger focus:ring-danger' : 'border-gray-300 focus:ring-accent'}`}
                            value={cargoWeight}
                            onChange={handleWeightChange}
                            required
                        />
                        {isOverweight && <p className="text-xs text-danger mt-1">Weight exceeds vehicle capacity! (Mock Limit &gt;1000)</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Select Driver *</label>
                        <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required>
                            <option value="">-- Select Available Driver --</option>
                            <option value="D-01">Alex Mathers (Van cleared)</option>
                            <option value="D-02">Sarah Khan (Truck cleared)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Origin Address *</label>
                        <input type="text" placeholder="Start location" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Destination Address *</label>
                        <input type="text" placeholder="End location" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Est. Fuel Cost (₹)</label>
                        <input type="number" placeholder="Optional override" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>

                    <div className="pt-4 flex space-x-3">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 text-dark rounded-md hover:bg-gray-50 text-sm font-medium transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={isOverweight} className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 text-sm font-medium transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                            Confirm & Dispatch
                        </button>
                    </div>
                </form>
            </Drawer>
        </div>
    );
}
