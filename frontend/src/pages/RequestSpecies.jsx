import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Send, AlertCircle } from 'lucide-react';

const RequestSpecies = () => {
    const [type, setType] = useState('species');
    const [name, setName] = useState('');
    const [parentSpecies, setParentSpecies] = useState('');
    const [speciesList, setSpeciesList] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchSpecies();
    }, []);

    const fetchSpecies = async () => {
        try {
            const { data } = await axios.get('/species');
            setSpeciesList(data);
        } catch (error) {
            console.error("Failed to fetch species", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (type === 'variety' && !parentSpecies) {
            setError('Please select a parent species for the variety.');
            return;
        }

        try {
            await axios.post('/requests', {
                type,
                name,
                parentSpecies: type === 'variety' ? parentSpecies : undefined
            });
            alert('Request submitted! Admin will review it shortly.');
            navigate('/');
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to submit request');
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 md:p-12">
            <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Request New Species/Variety
            </h1>

            <div className="glass-panel p-8 rounded-xl">
                <p className="text-slate-400 mb-6">
                    Can't find the fish you're looking for? Submit a request to add it to our system.
                </p>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg mb-6 flex items-center gap-2">
                        <AlertCircle size={18} /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm text-slate-400 mb-2">Request Type</label>
                        <div className="flex gap-4">
                            <label className={`flex-1 p-3 rounded-lg border cursor-pointer text-center transition-colors ${type === 'species' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'border-slate-700 hover:border-slate-500'}`}>
                                <input
                                    type="radio"
                                    name="type"
                                    value="species"
                                    checked={type === 'species'}
                                    onChange={() => setType('species')}
                                    className="hidden"
                                />
                                New Species
                            </label>
                            <label className={`flex-1 p-3 rounded-lg border cursor-pointer text-center transition-colors ${type === 'variety' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'border-slate-700 hover:border-slate-500'}`}>
                                <input
                                    type="radio"
                                    name="type"
                                    value="variety"
                                    checked={type === 'variety'}
                                    onChange={() => setType('variety')}
                                    className="hidden"
                                />
                                New Variety
                            </label>
                        </div>
                    </div>

                    {type === 'variety' && (
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Select Parent Species</label>
                            <select
                                className="w-full glass-input p-3 rounded-lg bg-slate-800"
                                value={parentSpecies}
                                onChange={e => setParentSpecies(e.target.value)}
                                required
                            >
                                <option value="">-- Select Species --</option>
                                {speciesList.map(s => (
                                    <option key={s._id} value={s._id}>{s.name}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Name</label>
                        <input
                            type="text"
                            required
                            className="w-full glass-input p-3 rounded-lg"
                            placeholder={type === 'species' ? "e.g. Clownfish" : "e.g. Platinum White"}
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="w-full glass-btn py-3 rounded-lg font-bold flex items-center justify-center gap-2">
                        <Send size={18} /> Submit Request
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RequestSpecies;
