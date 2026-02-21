import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VehicleRegistry from './pages/VehicleRegistry';
import TripDispatcher from './pages/TripDispatcher';
import MaintenanceLogs from './pages/MaintenanceLogs';
import ExpenseLogging from './pages/ExpenseLogging';
import DriverProfiles from './pages/DriverProfiles';
import Analytics from './pages/Analytics';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<DashboardLayout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/vehicles" element={<VehicleRegistry />} />
                    <Route path="/trips" element={<TripDispatcher />} />
                    <Route path="/maintenance" element={<MaintenanceLogs />} />
                    <Route path="/expenses" element={<ExpenseLogging />} />
                    <Route path="/drivers" element={<DriverProfiles />} />
                    <Route path="/analytics" element={<Analytics />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
