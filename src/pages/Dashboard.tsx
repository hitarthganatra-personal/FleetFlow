import React from 'react';
import MetricCard from '../components/ui/MetricCard';
import DataTable from '../components/ui/DataTable';
import StatusPill from '../components/ui/StatusPill';
import { Truck, AlertTriangle, TrendingUp, Package } from 'lucide-react';

const mockTrips = [
    { id: 'TRP-1001', vehicle: 'Van-05', driver: 'Alex M.', origin: 'Mumbai Depot', dest: 'Pune Hub', status: 'On Trip', eta: '2H 15M' },
    { id: 'TRP-1002', vehicle: 'Truck-02', driver: 'Sarah K.', origin: 'Delhi North', dest: 'Gurgaon', status: 'Completed', eta: '-' },
    { id: 'TRP-1003', vehicle: 'Bike-12', driver: 'John D.', origin: 'Bangalore East', dest: 'Bangalore West', status: 'Available', eta: 'Draft' },
    { id: 'TRP-1004', vehicle: 'Van-08', driver: 'Mike T.', origin: 'Chennai Port', dest: 'Vellore', status: 'In Shop', eta: '-' },
];

export default function Dashboard() {
    const columns = [
        { key: 'id', header: 'Trip ID' },
        { key: 'vehicle', header: 'Vehicle' },
        { key: 'driver', header: 'Driver' },
        { key: 'origin', header: 'Origin' },
        { key: 'dest', header: 'Destination' },
        { key: 'status', header: 'Status', render: (row: any) => <StatusPill status={row.status} /> },
        { key: 'eta', header: 'ETA' },
    ];

    return (
        <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard title="Active Fleet" value="45 / 50" icon={<Truck size={24} />} trend={{ value: '+2', isPositive: true }} />
                <MetricCard title="Maintenance Alerts" value="3" icon={<AlertTriangle size={24} />} trend={{ value: '-1', isPositive: true }} />
                <MetricCard title="Utilization Rate" value="84%" icon={<TrendingUp size={24} />} trend={{ value: '+5%', isPositive: true }} />
                <MetricCard title="Pending Cargo" value="1,240 kg" icon={<Package size={24} />} />
            </div>

            {/* Main Table Area */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-primary">Recent Trips</h2>

                    {/* Filters Mock */}
                    <div className="flex space-x-3">
                        <select className="border border-gray-300 rounded-md text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent">
                            <option>All Types</option>
                            <option>Truck</option>
                            <option>Van</option>
                        </select>
                        <select className="border border-gray-300 rounded-md text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent">
                            <option>All Status</option>
                            <option>On Trip</option>
                            <option>Available</option>
                        </select>
                    </div>
                </div>

                <DataTable data={mockTrips} columns={columns} />
            </div>
        </div>
    );
}
