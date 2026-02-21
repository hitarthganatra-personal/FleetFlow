import { create } from 'zustand';

export type Role = 'Admin' | 'Fleet Manager' | 'Dispatcher' | 'Safety Officer' | 'Financial Analyst';

interface AuthState {
    userRole: Role;
    setUserRole: (role: Role) => void;
    permissions: {
        canViewVehicles: boolean;
        canEditVehicles: boolean;
        canViewTrips: boolean;
        canCreateTrips: boolean;
        canViewMaintenance: boolean;
        canLogMaintenance: boolean;
        canViewExpenses: boolean;
        canLogExpenses: boolean;
        canViewDrivers: boolean;
        canEditDrivers: boolean;
        canViewAnalytics: boolean;
        canManageUsers: boolean;
    };
}

const getPermissionsForRole = (role: Role) => {
    switch (role) {
        case 'Admin':
            return {
                canViewVehicles: true, canEditVehicles: true,
                canViewTrips: true, canCreateTrips: true,
                canViewMaintenance: true, canLogMaintenance: true,
                canViewExpenses: true, canLogExpenses: true,
                canViewDrivers: true, canEditDrivers: true,
                canViewAnalytics: true, canManageUsers: true,
            };
        case 'Fleet Manager':
            return {
                canViewVehicles: true, canEditVehicles: true,
                canViewTrips: true, canCreateTrips: false,
                canViewMaintenance: true, canLogMaintenance: true,
                canViewExpenses: true, canLogExpenses: false,
                canViewDrivers: true, canEditDrivers: false,
                canViewAnalytics: true, canManageUsers: false,
            };
        case 'Dispatcher':
            return {
                canViewVehicles: true, canEditVehicles: false,
                canViewTrips: true, canCreateTrips: true,
                canViewMaintenance: false, canLogMaintenance: false,
                canViewExpenses: false, canLogExpenses: false,
                canViewDrivers: true, canEditDrivers: false,
                canViewAnalytics: false, canManageUsers: false,
            };
        case 'Safety Officer':
            return {
                canViewVehicles: true, canEditVehicles: false,
                canViewTrips: true, canCreateTrips: false,
                canViewMaintenance: true, canLogMaintenance: false,
                canViewExpenses: false, canLogExpenses: false,
                canViewDrivers: true, canEditDrivers: true,
                canViewAnalytics: true, canManageUsers: false,
            };
        case 'Financial Analyst':
            return {
                canViewVehicles: true, canEditVehicles: false,
                canViewTrips: true, canCreateTrips: false,
                canViewMaintenance: true, canLogMaintenance: false,
                canViewExpenses: true, canLogExpenses: true,
                canViewDrivers: false, canEditDrivers: false,
                canViewAnalytics: true, canManageUsers: false,
            };
    }
};

export const useAuthStore = create<AuthState>((set) => ({
    userRole: 'Admin', // Default to Admin for full visibility
    permissions: getPermissionsForRole('Admin'),
    setUserRole: (role) => set({ userRole: role, permissions: getPermissionsForRole(role) }),
}));
