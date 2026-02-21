import React from 'react';
import MetricCard from '../components/ui/MetricCard';
import { BarChart3, TrendingUp, IndianRupee, PieChart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const fuelEfficiencyData = [
    { month: 'Sep', 'Van-05': 10.2, 'Truck-02': 6.5 },
    { month: 'Oct', 'Van-05': 10.0, 'Truck-02': 6.2 },
    { month: 'Nov', 'Van-05': 9.8, 'Truck-02': 6.4 },
    { month: 'Dec', 'Van-05': 10.4, 'Truck-02': 6.1 },
    { month: 'Jan', 'Van-05': 10.1, 'Truck-02': 6.3 },
    { month: 'Feb', 'Van-05': 10.5, 'Truck-02': 6.6 },
];

const costVehiclesData = [
    { name: 'Truck-02', cost: 145000 },
    { name: 'Truck-01', cost: 132000 },
    { name: 'Van-08', cost: 89000 },
    { name: 'Van-05', cost: 72000 },
    { name: 'Bike-12', cost: 18000 },
];

export default function Analytics() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div>
                    <h1 className="text-xl font-bold text-primary flex items-center">
                        <BarChart3 size={24} className="mr-3 text-accent" />
                        Operational Analytics & Financial Reports
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Synthesize cost data and performance metrics to drive business decisions.</p>
                </div>
                <div className="space-x-3">
                    <button className="bg-white border border-gray-300 hover:bg-gray-50 text-dark px-4 py-2 rounded-md font-medium text-sm transition-colors shadow-sm">
                        Export PDF
                    </button>
                    <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors shadow-sm">
                        Export CSV
                    </button>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard title="Total Fuel Spend" value="₹4.2L" icon={<IndianRupee size={24} />} trend={{ value: '-₹12k', isPositive: true }} />
                <MetricCard title="Fleet Utilization" value="84%" icon={<PieChart size={24} />} trend={{ value: '+5%', isPositive: true }} />
                <MetricCard title="Avg Cost / km" value="₹12.50" icon={<TrendingUp size={24} />} trend={{ value: '+₹0.20', isPositive: false }} />
                <MetricCard title="Highest ROI Vehicle" value="Van-05" icon={<BarChart3 size={24} />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart 1 */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-primary mb-6">Fuel Efficiency Trend (km/L)</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={fuelEfficiencyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    cursor={{ stroke: '#E5E7EB', strokeWidth: 2 }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                                <Line type="monotone" dataKey="Van-05" stroke="#27AE60" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                                <Line type="monotone" dataKey="Truck-02" stroke="#E74C3C" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Chart 2 */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-primary mb-6">Top 5 Highest Cost Vehicles (INR)</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={costVehiclesData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#2C3E50', fontWeight: 500 }} width={80} />
                                <Tooltip
                                    cursor={{ fill: '#F3F4F6' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                    formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Total Cost']}
                                />
                                <Bar dataKey="cost" fill="#2980B9" radius={[0, 4, 4, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
