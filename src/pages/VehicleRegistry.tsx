import React, { useState } from 'react';
import DataTable from '../components/ui/DataTable';
import StatusPill from '../components/ui/StatusPill';
import Drawer from '../components/ui/Drawer';
import { Plus } from 'lucide-react';

const mockVehicles = [
    { id: 'V-001', name: 'Ford Transit', plate: 'KA-01-AB-1234', year: 2023, type: 'Van', capacity: 1500, odo: 45200, status: 'Available' },
    { id: 'V-002', name: 'Tata Ace', plate: 'MH-12-CD-5678', year: 2022, type: 'Truck', capacity: 2500, odo: 82100, status: 'On Trip' },
    { id: 'V-003', name: 'Bajaj RE', plate: 'DL-04-EF-9012', year: 2024, type: 'Bike', capacity: 300, odo: 12000, status: 'In Shop' },
    { id: 'V-004', name: 'Eicher Pro', plate: 'TN-09-GH-3456', year: 2021, type: 'Truck', capacity: 5000, odo: 150000, status: 'Retired' },
    { id: 'V-005', name: 'Maruti Suzuki Eeco', plate: 'GJ-05-IJ-7890', year: 2025, type: 'Van', capacity: 800, odo: 5000, status: 'Available' },
];

export default function VehicleRegistry() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const columns = [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Name/Model' },
        { key: 'plate', header: 'License Plate', render: (row: any) => <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">{row.plate}</span> },
        { key: 'year', header: 'Year' },
        { key: 'type', header: 'Type' },
        { key: 'capacity', header: 'Max Load (kg)' },
        { key: 'odo', header: 'Odometer (km)' },
        { key: 'status', header: 'Status', render: (row: any) => <StatusPill status={row.status} /> },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div>
                    <h1 className="text-xl font-bold text-primary">Vehicle Registry</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage physical assets and check availability state.</p>
                </div>
                <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center transition-colors shadow-sm"
                >
                    <Plus size={16} className="mr-2" />
                    Add Vehicle
                </button>
            </div>

            <DataTable data={mockVehicles} columns={columns} />

            <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Add New Vehicle">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsDrawerOpen(false); }}>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">License Plate *</label>
                        <input type="text" placeholder="e.g. MH-12-AB-1234" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Name/Model *</label>
                        <input type="text" placeholder="e.g. Ford Transit" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Year</label>
                            <input type="number" min="1990" max="2026" defaultValue={new Date().getFullYear()} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Type *</label>
                            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required>
                                <option value="Van">Van</option>
                                <option value="Truck">Truck</option>
                                <option value="Bike">Bike</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Max Capacity (kg) *</label>
                            <input type="number" placeholder="1000" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Initial Odo (km)</label>
                            <input type="number" defaultValue="0" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                        </div>
                    </div>
                    <div className="pt-4 flex space-x-3">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 text-dark rounded-md hover:bg-gray-50 text-sm font-medium transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 text-sm font-medium transition-colors">
                            Save Vehicle
                        </button>
                    </div>
                </form>
            </Drawer>
        </div>
    );
}
