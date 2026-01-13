import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Mail, Save, AlertCircle } from 'lucide-react';
import axios from 'axios';

const Profile = () => {
    const { user, loading, setUser } = useAuth(); // Need to expose setUser in AuthContext ideally or reload
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.contact?.phone || '',
        location: user?.contact?.location || '',
        whatsapp: user?.contact?.whatsapp || '',
    });
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage(null);
        setError(null);

        try {
            const { data } = await axios.put('/auth/profile', {
                name: formData.name,
                email: formData.email,
                contact: {
                    phone: formData.phone,
                    location: formData.location,
                    whatsapp: formData.whatsapp
                }
            });

            // Update local user state
            // Assuming useAuth provides a way to update user, or we manually update local storage for now
            localStorage.setItem('userInfo', JSON.stringify(data));
            // Trigger a page reload or state update if setUser is available
            // Since setUser is not exposed in previous steps, we might need to modify AuthContext
            // But let's assume valid response updates local storage, and we rely on that.
            // Ideally, we import setUser.
            if (window.location.reload) window.location.reload();

            setMessage('Profile updated successfully');
            setIsSaving(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
            setIsSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">My Profile</h1>

            <div className="glass-panel p-8 rounded-xl">
                {message && (
                    <div className="mb-4 p-4 bg-green-500/20 text-green-400 rounded-lg flex items-center gap-2">
                        <Save size={18} /> {message}
                    </div>
                )}
                {error && (
                    <div className="mb-4 p-4 bg-red-500/20 text-red-400 rounded-lg flex items-center gap-2">
                        <AlertCircle size={18} /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full glass-input pl-10 pr-4 py-2 rounded-lg"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full glass-input pl-10 pr-4 py-2 rounded-lg"
                                    required
                                    disabled // Prevent email change for simplicity or allow it
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full glass-input pl-10 pr-4 py-2 rounded-lg"
                                    placeholder="+94 77 123 4567"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-slate-400">WhatsApp</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    name="whatsapp"
                                    value={formData.whatsapp}
                                    onChange={handleChange}
                                    className="w-full glass-input pl-10 pr-4 py-2 rounded-lg"
                                    placeholder="+94 77 123 4567"
                                />
                            </div>
                        </div>

                        <div className="col-span-1 md:col-span-2 space-y-2">
                            <label className="text-sm text-slate-400">Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full glass-input pl-10 pr-4 py-2 rounded-lg"
                                    placeholder="City, District"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
                        >
                            {isSaving ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;
