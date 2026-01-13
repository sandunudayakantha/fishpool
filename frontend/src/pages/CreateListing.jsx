import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const CreateListing = () => {
    const { id } = useParams();
    const isEditMode = !!id;

    const [speciesList, setSpeciesList] = useState([]);
    const [varietyList, setVarietyList] = useState([]);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        species: '',
        variety: '',
        quantity: 1,
        retailPrice: '',
        wholesalePrice: '',
        size: '',
        age: '',
        gender: 'mixed',
        breedingStatus: 'not_paired',
        foodType: '',
        frequency: ''
    });

    const [imageFiles, setImageFiles] = useState([]);
    const [videoFile, setVideoFile] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        fetchSpecies();
        if (isEditMode) {
            fetchListingDetails();
        }
    }, [id]);

    const fetchSpecies = async () => {
        try {
            const { data } = await axios.get('/species');
            setSpeciesList(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchListingDetails = async () => {
        try {
            const { data } = await axios.get(`/listings/${id}`); // Assuming axios baseURL has /api

            // Populate form
            setFormData({
                species: data.species?._id || data.species, // Handle populated or ID
                variety: data.variety?._id || data.variety,
                quantity: data.quantity,
                retailPrice: data.price?.retail || '',
                wholesalePrice: data.price?.wholesale || '',
                size: data.size || '',
                age: data.age || '',
                gender: data.gender || 'mixed',
                breedingStatus: data.breedingStatus || 'not_paired',
                foodType: data.feedingDetails?.foodType || '',
                frequency: data.feedingDetails?.frequency || ''
            });

            // Fetch varieties for the selected species
            if (data.species) {
                const speciesId = data.species._id || data.species;
                const varietyRes = await axios.get(`/species/${speciesId}/varieties`);
                setVarietyList(varietyRes.data);
            }
        } catch (error) {
            console.error("Failed to fetch listing", error);
            alert("Could not load listing details.");
            navigate('/seller/dashboard');
        }
    };

    const handleSpeciesChange = async (e) => {
        const speciesId = e.target.value;
        setFormData({ ...formData, species: speciesId, variety: '' });
        if (!speciesId) {
            setVarietyList([]);
            return;
        }
        try {
            const { data } = await axios.get(`/species/${speciesId}/varieties`);
            setVarietyList(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setImageFiles([...e.target.files]);
    };

    const handleVideoChange = (e) => {
        setVideoFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                species: formData.species,
                variety: formData.variety,
                quantity: formData.quantity,
                size: formData.size,
                age: formData.age,
                gender: formData.gender,
                breedingStatus: formData.breedingStatus,
                price: {
                    retail: formData.retailPrice,
                    wholesale: formData.wholesalePrice || 0
                },
                feedingDetails: {
                    foodType: formData.foodType,
                    frequency: formData.frequency
                }
            };

            if (isEditMode) {
                await axios.put(`/listings/${id}`, payload);
            } else {
                // Creation Mode (FormData)
                const data = new FormData();
                data.append('species', formData.species);
                data.append('variety', formData.variety);
                data.append('quantity', formData.quantity);
                data.append('size', formData.size);
                data.append('age', formData.age);
                data.append('gender', formData.gender);
                data.append('breedingStatus', formData.breedingStatus);
                data.append('price', JSON.stringify(payload.price));
                data.append('feedingDetails', JSON.stringify(payload.feedingDetails));

                imageFiles.forEach(file => data.append('images', file));
                if (videoFile) data.append('video', videoFile);

                await axios.post('/listings', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }

            navigate('/seller/dashboard');
        } catch (error) {
            console.error("Failed to save listing", error);
            alert("Failed to save listing. Please check all fields.");
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">{isEditMode ? 'Edit Listing' : 'List New Fish Stock'}</h1>

            <div className="glass-panel p-8 rounded-xl">
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-cyan-400 border-b border-white/10 pb-2">Species & Variety</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Species</label>
                                <select
                                    required
                                    name="species"
                                    className="w-full glass-input p-3 rounded-lg bg-slate-800"
                                    value={formData.species}
                                    onChange={handleSpeciesChange}
                                >
                                    <option value="">Select Species</option>
                                    {speciesList.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Variety</label>
                                <select
                                    required
                                    name="variety"
                                    className="w-full glass-input p-3 rounded-lg bg-slate-800"
                                    value={formData.variety}
                                    onChange={handleChange}
                                    disabled={!formData.species}
                                >
                                    <option value="">Select Variety</option>
                                    {varietyList.map(v => <option key={v._id} value={v._id}>{v.name}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Pricing & Stock */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-cyan-400 border-b border-white/10 pb-2">Stock & Pricing</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Quantity Available</label>
                                <input type="number" name="quantity" required min="1" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.quantity} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Retail Price (Rs.)</label>
                                <input type="number" name="retailPrice" required min="0" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.retailPrice} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Wholesale Price (Optional)</label>
                                <input type="number" name="wholesalePrice" min="0" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.wholesalePrice} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    {/* Physical Details */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-cyan-400 border-b border-white/10 pb-2">Physical Attributes</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Gender</label>
                                <select name="gender" className="w-full glass-input p-3 rounded-lg bg-slate-800"
                                    value={formData.gender} onChange={handleChange}>
                                    <option value="mixed">Mixed</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Size (e.g. 2")</label>
                                <input type="text" name="size" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.size} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Age (e.g. 3 mo)</label>
                                <input type="text" name="age" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.age} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Breeding Status</label>
                                <select name="breedingStatus" className="w-full glass-input p-3 rounded-lg bg-slate-800"
                                    value={formData.breedingStatus} onChange={handleChange}>
                                    <option value="not_paired">Not Paired</option>
                                    <option value="paired_out">Paired Out</option>
                                    <option value="confirmed_pair">Confirmed Pair</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Feeding Info */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-cyan-400 border-b border-white/10 pb-2">Care & Media</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Food Type (e.g. Pellets)</label>
                                <input type="text" name="foodType" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.foodType} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-400 mb-1">Feeding Frequency</label>
                                <input type="text" name="frequency" className="w-full glass-input p-3 rounded-lg"
                                    value={formData.frequency} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    {/* File Uploads - Show only on Create for now or optional on Edit */}
                    {!isEditMode && (
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-cyan-400 border-b border-white/10 pb-2">Photos & Videos</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Upload Images (Max 5)</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleImageChange}
                                        className="w-full glass-input p-3 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-500/10 file:text-cyan-400 hover:file:bg-cyan-500/20"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">{imageFiles.length} images selected</p>
                                </div>
                                <div>
                                    <label className="block text-sm text-slate-400 mb-1">Upload Video (Max 1)</label>
                                    <input
                                        type="file"
                                        accept="video/*"
                                        onChange={handleVideoChange}
                                        className="w-full glass-input p-3 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-500/10 file:text-cyan-400 hover:file:bg-cyan-500/20"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">{videoFile ? videoFile.name : 'No video selected'}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <button type="submit" disabled={loading} className="w-full glass-btn py-4 rounded-lg font-bold text-lg hover:scale-[1.01] transition-transform">
                        {loading ? 'Uploading & Publishing...' : (isEditMode ? 'Update Listing' : 'Publish Listing')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateListing;
