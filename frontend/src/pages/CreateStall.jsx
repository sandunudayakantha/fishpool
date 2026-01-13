import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateStall = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [isEdit, setIsEdit] = useState(false);
    const navigate = useNavigate();

    // Check if we are in edit mode (simple check if URL contains 'edit')
    const editing = window.location.pathname.includes('edit-stall');

    React.useEffect(() => {
        if (editing) {
            setIsEdit(true);
            fetchStallData();
        }
    }, []);

    const fetchStallData = async () => {
        try {
            const { data } = await axios.get('/stalls/me');
            setName(data.name);
            setDescription(data.description);
            setLocation(data.location);
        } catch (error) {
            console.error("Failed to fetch stall data", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                name,
                description,
                location,
                images: [] // Placeholder
            };

            if (isEdit) {
                await axios.put('/stalls/me', payload);
            } else {
                await axios.post('/stalls', payload);
            }
            navigate('/seller/dashboard');
        } catch (error) {
            console.error("Failed to save stall", error);
            alert("Failed to save stall.");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">{isEdit ? 'Edit Your Stall' : 'Setup Your Fish Stall'}</h1>

            <div className="glass-panel p-8 rounded-xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Stall Name</label>
                        <input
                            type="text"
                            required
                            className="w-full glass-input p-3 rounded-lg"
                            placeholder="e.g. Ocean Blue Aqua"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Location</label>
                        <input
                            type="text"
                            required
                            className="w-full glass-input p-3 rounded-lg"
                            placeholder="e.g. Colombo, Sri Lanka"
                            value={location}
                            onChange={e => setLocation(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Description</label>
                        <textarea
                            className="w-full glass-input p-3 rounded-lg h-32"
                            placeholder="Tell us about your stall..."
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="w-full glass-btn py-3 rounded-lg font-bold">
                        {isEdit ? 'Update Stall' : 'Create Stall'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateStall;
