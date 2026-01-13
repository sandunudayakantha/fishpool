import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User, LogOut, Fish, ShoppingBag, Store } from 'lucide-react';

const Navbar = () => {
    const { user, logout, switchMode } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
        setIsOpen(false);
    };

    const getDashboardLink = () => {
        if (user.role === 'superadmin') return '/admin';
        if (user.currentMode === 'seller') return '/seller/dashboard';
        return '/profile';
    };

    const toggleMenu = () => setIsOpen(!isOpen);

    const NavLinks = ({ mobile = false }) => (
        <>
            <Link to="/fish-pool" onClick={() => mobile && setIsOpen(false)} className={`${mobile ? 'text-lg py-2' : 'text-sm'} font-medium hover:text-cyan-400 transition-colors`}>
                Fish Pool
            </Link>
            <Link to="/about" onClick={() => mobile && setIsOpen(false)} className={`${mobile ? 'text-lg py-2' : 'text-sm'} font-medium hover:text-cyan-400 transition-colors`}>
                About Us
            </Link>
            <Link to="/contact" onClick={() => mobile && setIsOpen(false)} className={`${mobile ? 'text-lg py-2' : 'text-sm'} font-medium hover:text-cyan-400 transition-colors`}>
                Contact Us
            </Link>
            <Link to="/request-species" onClick={() => mobile && setIsOpen(false)} className={`${mobile ? 'text-lg py-2' : 'text-sm'} font-medium hover:text-cyan-400 transition-colors`}>
                Request Species
            </Link>
        </>
    );

    return (
        <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/10 px-4 py-3">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent z-50 relative">
                    <Fish className="w-8 h-8 text-cyan-400" />
                    <span>FishPool</span>
                </Link>

                {/* Desktop Links */}
                <div className="ml-8 hidden md:flex items-center gap-6">
                    <NavLinks />
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-6">
                    {user ? (
                        <>
                            {user.role === 'superadmin' && (
                                <Link to="/admin" className="text-sm font-medium hover:text-cyan-400 transition-colors">Admin</Link>
                            )}

                            {user.role !== 'superadmin' && (
                                <button
                                    onClick={switchMode}
                                    className="flex items-center gap-2 text-sm font-medium glass-card px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
                                >
                                    {user.currentMode === 'buyer' ? <ShoppingBag size={16} /> : <Store size={16} />}
                                    <span className="capitalize">{user.currentMode} Mode</span>
                                </button>
                            )}

                            <div className="flex items-center gap-3">
                                <Link to={getDashboardLink()} className="flex items-center gap-2 p-2 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-cyan-400">
                                    <User size={20} />
                                    <span className="text-sm">{user.name}</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-red-400"
                                    title="Logout"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-sm font-medium hover:text-cyan-400 transition-colors">Login</Link>
                            <Link to="/register" className="glass-btn px-4 py-2 rounded-lg text-sm font-medium">Get Started</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button & Mode */}
                <div className="flex items-center gap-3 md:hidden">
                    {user && user.role !== 'superadmin' && (
                        <button
                            onClick={switchMode}
                            className="flex items-center gap-1 text-xs font-bold glass-card px-2 py-1.5 rounded-full"
                        >
                            {user.currentMode === 'buyer' ? <ShoppingBag size={14} className="text-cyan-400" /> : <Store size={14} className="text-purple-400" />}
                            <span className="capitalize">{user.currentMode}</span>
                        </button>
                    )}
                    <button onClick={toggleMenu} className="z-50 relative text-slate-200 p-1">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Sidebar Overlay */}
                <div className={`fixed inset-0 bg-slate-950/30 backdrop-blur-2xl border-l border-white/20 shadow-2xl z-40 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-center items-center gap-8 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex flex-col items-center gap-6 text-center">
                        <NavLinks mobile={true} />

                        <div className="w-16 h-px bg-white/10 my-2"></div>

                        {user ? (
                            <div className="flex flex-col gap-6 items-center">
                                <Link to={getDashboardLink()} onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-lg font-medium text-slate-300">
                                    <User size={20} /> {user.name}
                                </Link>

                                {user.role === 'superadmin' && (
                                    <Link to="/admin" onClick={() => setIsOpen(false)} className="text-lg font-medium text-cyan-400">Admin Dashboard</Link>
                                )}

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-red-400 hover:text-red-300 mt-4"
                                >
                                    <LogOut size={20} /> Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4 mt-4 w-full px-8">
                                <Link to="/login" onClick={() => setIsOpen(false)} className="text-lg font-medium text-center py-2">Login</Link>
                                <Link to="/register" onClick={() => setIsOpen(false)} className="glass-btn px-6 py-3 rounded-xl text-lg font-medium text-center">Get Started</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
