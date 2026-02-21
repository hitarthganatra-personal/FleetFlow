import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    Menu, X, LayoutDashboard, Truck,
    Map, Wrench, IndianRupee, Users,
    BarChart3, LogOut, Bell
} from 'lucide-react';
import { useAuthStore, Role } from '../../store/authStore';

const allNavItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, flag: 'always' as const },
    { path: '/vehicles', label: 'Vehicle Registry', icon: Truck, flag: 'canViewVehicles' as const },
    { path: '/trips', label: 'Trip Dispatcher', icon: Map, flag: 'canViewTrips' as const },
    { path: '/maintenance', label: 'Maintenance Logs', icon: Wrench, flag: 'canViewMaintenance' as const },
    { path: '/expenses', label: 'Expense & Fuel', icon: IndianRupee, flag: 'canViewExpenses' as const },
    { path: '/drivers', label: 'Driver Profiles', icon: Users, flag: 'canViewDrivers' as const },
    { path: '/analytics', label: 'Analytics & Reports', icon: BarChart3, flag: 'canViewAnalytics' as const },
];

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();
    const { userRole, setUserRole, permissions } = useAuthStore();

    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setUserRole(e.target.value as Role);
    };

    const visibleNavItems = allNavItems.filter((item) => {
        if (item.flag === 'always') return true;
        return permissions[item.flag as keyof typeof permissions];
    });

    return (
        <div className="flex bg-neutral min-h-screen font-sans">
            {/* Sidebar */}
            <aside
                className={`${collapsed ? 'w-16' : 'w-60'} bg-gradient-to-b from-primary to-slate-800 text-white transition-all duration-300 flex flex-col fixed inset-y-0 z-10 shadow-xl`}
            >
                <div className="h-14 flex items-center justify-between px-4 border-b border-white/10">
                    {!collapsed && <span className="font-bold text-xl tracking-wide">FleetFlow</span>}
                    <button onClick={() => setCollapsed(!collapsed)} className="text-gray-300 hover:text-white ml-auto">
                        {collapsed ? <Menu size={20} /> : <X size={20} />}
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1">
                        {visibleNavItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname.startsWith(item.path);
                            return (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className={`flex items-center px-4 py-3 mx-2 rounded-md transition-all duration-200 ${isActive ? 'bg-accent text-white shadow-md shadow-accent/20' : 'text-indigo-100 hover:bg-white/10 hover:text-white'
                                            }`}
                                        title={collapsed ? item.label : undefined}
                                    >
                                        <Icon size={20} className={`min-w-[20px] ${isActive ? 'text-white' : 'text-indigo-300'}`} />
                                        {!collapsed && <span className="ml-3 text-sm font-medium whitespace-nowrap">{item.label}</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="p-4 border-t border-indigo-700/50">
                    <div className={`flex items-center ${collapsed ? 'justify-center' : ''}`}>
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm font-bold shrink-0 shadow-sm shadow-accent/30">
                            {userRole.substring(0, 2).toUpperCase()}
                        </div>
                        {!collapsed && (
                            <div className="ml-3 overflow-hidden">
                                <select
                                    className="bg-transparent text-white text-sm font-bold focus:outline-none w-full appearance-none cursor-pointer"
                                    value={userRole}
                                    onChange={handleRoleChange}
                                >
                                    <option value="Admin" className="text-dark bg-white">Admin User</option>
                                    <option value="Fleet Manager" className="text-dark bg-white">Fleet Manager</option>
                                    <option value="Dispatcher" className="text-dark bg-white">Dispatcher</option>
                                    <option value="Safety Officer" className="text-dark bg-white">Safety Officer</option>
                                    <option value="Financial Analyst" className="text-dark bg-white">Financial Analyst</option>
                                </select>
                                <p className="text-xs text-indigo-300 mt-0.5 truncate uppercase tracking-wider">Role Toggle</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-60'}`}>
                {/* Topbar */}
                <header className="h-14 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center px-6 sticky top-0 z-10 shadow-sm">
                    <div className="flex-1 flex items-center">
                        <h1 className="text-xl font-bold text-primary capitalize bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                            {location.pathname.split('/')[1] || 'Dashboard'}
                        </h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-500 hover:text-primary relative p-1 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full ring-2 ring-white"></span>
                        </button>
                        <button className="flex items-center text-gray-600 hover:text-danger hover:bg-danger/10 p-2 rounded-md transition-colors text-sm font-medium">
                            <LogOut size={18} className="mr-2" />
                            Logout
                        </button>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-neutral max-w-[1440px] mx-auto w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
