import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, List } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [species, setSpecies] = useState([]);
    const [varieties, setVarieties] = useState([]);
    const [newSpeciesName, setNewSpeciesName] = useState('');

    // Variety Form State
    const [selectedSpeciesId, setSelectedSpeciesId] = useState('');
    const [newVarietyName, setNewVarietyName] = useState('');

    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('species');

    useEffect(() => {
        fetchSpecies();
        // Placeholder for fetchUsers, assuming it will be implemented later
        // fetchUsers();
        fetchRequests();
    }, []);

    // Fetch varieties when a species is selected or tab changes
    useEffect(() => {
        if (activeTab === 'varieties' && selectedSpeciesId) {
            fetchVarieties(selectedSpeciesId);
        }
    }, [activeTab, selectedSpeciesId]);

    const fetchSpecies = async () => {
        try {
            const { data } = await axios.get('/species');
            setSpecies(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const fetchVarieties = async (speciesId) => {
        try {
            const { data } = await axios.get(`/species/${speciesId}/varieties`);
            setVarieties(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchRequests = async () => {
        try {
            const { data } = await axios.get('/requests');
            setRequests(data);
        } catch (error) {
            console.error("Failed to fetch requests", error);
        }
    };

    const handleRequestAction = async (id, status, currentName) => {
        let finalName = currentName;
        if (status === 'approved') {
            finalName = prompt("Confirm or Edit Name for Approval:", currentName);
            if (!finalName) return; // Cancelled
        }

        try {
            await axios.put(`/requests/${id}`, { status, finalName });
            alert(`Request ${status} successfully.`);
            fetchRequests();
            // Refresh species list if approved
            if (status === 'approved') fetchSpecies();
        } catch (error) {
            console.error("Failed to update request", error);
            alert("Failed to update request: " + (error.response?.data?.message || "Unknown error"));
        }
    };

    const handleCreateSpecies = async (e) => {
        e.preventDefault();
        if (!newSpeciesName) return;

        try {
            await axios.post('/species', { name: newSpeciesName });
            setNewSpeciesName('');
            fetchSpecies();
        } catch (error) {
            console.error("Failed to create species");
        }
    };

    const handleCreateVariety = async (e) => {
        e.preventDefault();
        if (!newVarietyName || !selectedSpeciesId) return;

        try {
            // Note: Route is POST /api/species/varieties based on speciesRoutes.js
            await axios.post('/species/varieties', {
                speciesId: selectedSpeciesId,
                name: newVarietyName
            });
            setNewVarietyName('');
            fetchVarieties(selectedSpeciesId);
        } catch (error) {
            console.error("Failed to create variety", error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold flex items-center gap-4">
                    Admin Dashboard
                    <Link to="/profile" className="text-sm font-normal text-slate-400 hover:text-cyan-400 border border-slate-700 px-3 py-1 rounded-full">
                        My Profile
                    </Link>
                </h1>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('species')}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'species' ? 'bg-cyan-500/20 text-cyan-400' : 'hover:bg-white/10'}`}
                    >
                        Species
                    </button>
                    <button
                        onClick={() => setActiveTab('varieties')}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'varieties' ? 'bg-cyan-500/20 text-cyan-400' : 'hover:bg-white/10'}`}
                    >
                        Varieties
                    </button>
                </div>
            </div>

            {activeTab === 'species' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Create Species */}
                    <div className="glass-panel p-6 rounded-xl">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Plus className="text-cyan-400" /> Add New Species
                        </h2>
                        <form onSubmit={handleCreateSpecies} className="flex gap-4">
                            <input
                                type="text"
                                className="glass-input flex-1 p-3 rounded-lg"
                                placeholder="e.g. Guppy, Betta"
                                value={newSpeciesName}
                                onChange={(e) => setNewSpeciesName(e.target.value)}
                            />
                            <button type="submit" className="glass-btn px-6 py-2 rounded-lg">Add</button>
                        </form>
                    </div>

                    {/* List Species */}
                    <div className="glass-panel p-6 rounded-xl">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <List className="text-cyan-400" /> Existing Species
                        </h2>
                        {loading ? <p>Loading...</p> : (
                            <ul className="space-y-3">
                                {species.map(s => (
                                    <li key={s._id} className="p-3 glass-card rounded-lg flex justify-between items-center">
                                        <span>{s.name}</span>
                                        <span className="text-xs text-slate-400">{new Date(s.createdAt).toLocaleDateString()}</span>
                                    </li>
                                ))}
                                {species.length === 0 && <p className="text-slate-500 text-sm">No species found.</p>}
                            </ul>
                        )}
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Create Variety */}
                    <div className="glass-panel p-6 rounded-xl">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Plus className="text-cyan-400" /> Add New Variety
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Select Species</label>
                                <select
                                    className="w-full glass-input p-3 rounded-lg bg-slate-800"
                                    value={selectedSpeciesId}
                                    onChange={(e) => {
                                        setSelectedSpeciesId(e.target.value);
                                        setVarieties([]); // Clear old list while loading
                                    }}
                                >
                                    <option value="">-- Choose Species --</option>
                                    {species.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                                </select>
                            </div>

                            <form onSubmit={handleCreateVariety} className="flex gap-4">
                                <input
                                    type="text"
                                    className="glass-input flex-1 p-3 rounded-lg"
                                    placeholder="e.g. Red Cobra, Albino"
                                    value={newVarietyName}
                                    onChange={(e) => setNewVarietyName(e.target.value)}
                                    disabled={!selectedSpeciesId}
                                />
                                <button
                                    type="submit"
                                    className="glass-btn px-6 py-2 rounded-lg disabled:opacity-50"
                                    disabled={!selectedSpeciesId}
                                >
                                    Add
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* List Varieties */}
                    <div className="glass-panel p-6 rounded-xl">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <List className="text-cyan-400" /> Varieties for Selected Species
                        </h2>
                        {!selectedSpeciesId ? (
                            <p className="text-slate-500">Please select a species to view varieties.</p>
                        ) : (
                            <ul className="space-y-3">
                                {varieties.map(v => (
                                    <li key={v._id} className="p-3 glass-card rounded-lg flex justify-between items-center">
                                        <span>{v.name}</span>
                                        <span className="text-xs text-slate-400">{new Date(v.createdAt).toLocaleDateString()}</span>
                                    </li>
                                ))}
                                {varieties.length === 0 && <p className="text-slate-500 text-sm">No varieties found for this species.</p>}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
