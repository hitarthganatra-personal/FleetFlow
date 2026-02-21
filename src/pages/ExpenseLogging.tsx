import React, { useState } from 'react';
import DataTable from '../components/ui/DataTable';
import Drawer from '../components/ui/Drawer';
import { IndianRupee, FileText } from 'lucide-react';

const mockExpenses = [
    { tripId: 'TRP-1001', driver: 'Alex M.', distance: '120 km', fuel: '15 L', costPerL: '₹95.00', totalFuel: '₹1,425', misc: '₹300 (Tolls)', total: '₹1,725' },
    { tripId: 'TRP-1002', driver: 'Sarah K.', distance: '450 km', fuel: '60 L', costPerL: '₹98.00', totalFuel: '₹5,880', misc: '₹1,200 (Food/Toll)', total: '₹7,080' },
    { tripId: 'TRP-1005', driver: 'Mike T.', distance: '80 km', fuel: '8 L', costPerL: '₹95.00', totalFuel: '₹760', misc: '₹0', total: '₹760' },
];

export default function ExpenseLogging() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [liters, setLiters] = useState('');
    const [costPerL, setCostPerL] = useState('95');

    const columns = [
        { key: 'tripId', header: 'Trip ID', render: (row: any) => <span className="font-mono text-accent">{row.tripId}</span> },
        { key: 'driver', header: 'Driver' },
        { key: 'distance', header: 'Distance' },
        { key: 'fuel', header: 'Fuel Filled' },
        { key: 'costPerL', header: 'Cost per Liter' },
        { key: 'totalFuel', header: 'Total Fuel Cost', render: (row: any) => <span className="font-medium text-gray-700">{row.totalFuel}</span> },
        { key: 'misc', header: 'Misc Expenses' },
        { key: 'total', header: 'Grand Total', render: (row: any) => <span className="font-bold text-danger">{row.total}</span> },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div>
                    <h1 className="text-xl font-bold text-primary flex items-center">
                        <IndianRupee size={24} className="mr-3 text-success" />
                        Expense & Fuel Ledger
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Record all operational costs tied to specific vehicles and trips.</p>
                </div>
                <button
                    onClick={() => setIsDrawerOpen(true)}
                    className="bg-success hover:bg-success/90 text-white px-4 py-2 rounded-md font-medium text-sm flex items-center transition-colors shadow-sm"
                >
                    <FileText size={16} className="mr-2" />
                    Add Expense Record
                </button>
            </div>

            <DataTable data={mockExpenses} columns={columns} />

            <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Add Expense Record">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsDrawerOpen(false); }}>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Trip ID *</label>
                        <input type="text" placeholder="e.g. TRP-1008" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" required />
                        <p className="text-xs text-gray-400 mt-1">Driver and Vehicle will be auto-linked.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Distance Covered (km)</label>
                        <input type="number" placeholder="100" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Liters Filled</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={liters}
                                onChange={(e) => setLiters(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Cost per Liter (₹)</label>
                            <input
                                type="number"
                                value={costPerL}
                                onChange={(e) => setCostPerL(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                            />
                        </div>
                    </div>

                    <div className="bg-gray-100 p-3 rounded-md border border-gray-200">
                        <div className="text-sm font-semibold text-gray-600">Calculated Fuel Cost:</div>
                        <div className="text-lg font-bold text-dark">₹{(parseFloat(liters || '0') * parseFloat(costPerL || '0')).toFixed(2)}</div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Misc Expenses (Tolls, Food)</label>
                        <input type="number" placeholder="₹0" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Notes</label>
                        <input type="text" placeholder="Detail any misc expenses..." className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
                    </div>

                    <div className="pt-4 flex space-x-3">
                        <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 text-dark rounded-md hover:bg-gray-50 text-sm font-medium transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-success text-white rounded-md hover:bg-success/90 text-sm font-medium transition-colors">
                            Save Expense
                        </button>
                    </div>
                </form>
            </Drawer>
        </div>
    );
}
