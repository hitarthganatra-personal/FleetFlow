import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Login() {
    const navigate = useNavigate();
    const { setUserRole } = useAuthStore();
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [number, setNumber] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) {
            // Basic mock authentication: Set role to Admin for demo purposes, or dispatch logic
            setUserRole('Admin');
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-neutral">
            <div className="bg-white p-8 rounded-xl shadow-xl border border-gray-200 w-full max-w-md">
                <div className="flex flex-col items-center mb-8">
                    <div className="bg-primary p-4 rounded-full mb-4">
                        <Truck size={36} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-primary">FleetFlow</h1>
                    <p className="text-gray-500 text-sm mt-1 text-center">Modular Fleet & Logistics Management</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Email Address</label>
                        <input
                            type="email"
                            placeholder="admin@fleetflow.com"
                            className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-dark mb-1">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {!isRegister && (
                        <div className="flex items-center justify-between mt-2">
                            <label className="flex items-center text-sm text-gray-500">
                                <input type="checkbox" className="mr-2 border-gray-300 rounded" />
                                Remember Me
                            </label>
                            <a href="#" className="text-sm font-medium text-accent hover:underline">Forgot Password?</a>
                        </div>
                    )}

                    {isRegister && (
                        <div>
                            <label className="block text-sm font-medium text-dark mb-1">Phone Number</label>
                            <input
                                type="tel"
                                placeholder="+91..."
                                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                                value={number}
                                onChange={(e) => setNumber(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!email || !password || (isRegister && !number)}
                        className="w-full bg-primary text-white font-bold py-3 mt-4 rounded-md hover:bg-primary/90 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {isRegister ? 'Register' : 'Login'}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-gray-500">
                        {isRegister ? 'Already have an account?' : "Don't have an account?"}
                    </span>
                    <button
                        onClick={() => setIsRegister(!isRegister)}
                        className="ml-2 font-medium text-accent hover:underline focus:outline-none"
                    >
                        {isRegister ? 'Login instead' : 'Register'}
                    </button>
                </div>
            </div>
        </div>
    );
}
