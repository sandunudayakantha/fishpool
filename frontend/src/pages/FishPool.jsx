import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Filter, Search, RotateCcw, MapPin, Store, DollarSign } from 'lucide-react';

const FishPool = () => {
    const [listings, setListings] = useState([]);
    const [filteredListings, setFilteredListings] = useState([]);
    const [speciesList, setSpeciesList] = useState([]);
    const [varietyList, setVarietyList] = useState([]);
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        species: '',
        variety: '',
        minPrice: '',
        maxPrice: '',
        location: '',
        size: '',
        breeder: '',
        inStock: true
    });

    useEffect(() => {
        fetchInitialData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [filters, listings]);

    const fetchInitialData = async () => {
        try {
            const [listingsRes, speciesRes] = await Promise.all([
                axios.get('/listings'),
                axios.get('/species')
            ]);

            setListings(Array.isArray(listingsRes.data) ? listingsRes.data : []);
            setSpeciesList(Array.isArray(speciesRes.data) ? speciesRes.data : []);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch data", error);
            setLoading(false);
        }
    };

    const handleSpeciesChange = async (e) => {
        const speciesId = e.target.value;
        setFilters({ ...filters, species: speciesId, variety: '' });

        if (speciesId) {
            try {
                const { data } = await axios.get(`/species/${speciesId}/varieties`);
                setVarietyList(data);
            } catch (error) {
                console.error(error);
            }
        } else {
            setVarietyList([]);
        }
    };

    const handleFilterChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const resetFilters = () => {
        setFilters({
            species: '',
            variety: '',
            minPrice: '',
            maxPrice: '',
            location: '',
            size: '',
            breeder: '',
            inStock: true
        });
        setVarietyList([]);
    };

    const applyFilters = () => {
        let result = listings;

        if (filters.species) {
            result = result.filter(item => (item.species?._id || item.species) === filters.species);
        }
        if (filters.variety) {
            result = result.filter(item => (item.variety?._id || item.variety) === filters.variety);
        }
        if (filters.minPrice) {
            result = result.filter(item => item.price.retail >= Number(filters.minPrice));
        }
        if (filters.maxPrice) {
            result = result.filter(item => item.price.retail <= Number(filters.maxPrice));
        }
        if (filters.location) {
            const term = filters.location.toLowerCase();
            result = result.filter(item => item.stall?.location.toLowerCase().includes(term));
        }
        if (filters.size) {
            const term = filters.size.toLowerCase();
            result = result.filter(item => (item.size || '').toLowerCase().includes(term));
        }
        if (filters.breeder) {
            const term = filters.breeder.toLowerCase();
            result = result.filter(item => item.stall?.name.toLowerCase().includes(term));
        }
        if (filters.inStock) {
            result = result.filter(item => item.status === 'available' && item.quantity > 0);
        }

        setFilteredListings(result);
    };

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-6">
            <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Fish Pool Marketplace
            </h1>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Filters Sidebar */}
                <div className="lg:w-1/4">
                    <div className="glass-panel p-6 rounded-xl sticky top-24 max-h-[85vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <Filter size={20} /> Filters
                            </h2>
                            <button onClick={resetFilters} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                                <RotateCcw size={12} /> Reset
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Species & Variety */}
                            <div className="space-y-3">
                                <label className="text-sm text-slate-400">Species</label>
                                <select
                                    name="species"
                                    value={filters.species}
                                    onChange={handleSpeciesChange}
                                    className="w-full glass-input p-2 rounded-lg text-sm bg-slate-800"
                                >
                                    <option value="">All Species</option>
                                    {speciesList.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                                </select>

                                <label className="text-sm text-slate-400">Variety</label>
                                <select
                                    name="variety"
                                    value={filters.variety}
                                    onChange={handleFilterChange}
                                    disabled={!filters.species}
                                    className="w-full glass-input p-2 rounded-lg text-sm bg-slate-800 disabled:opacity-50"
                                >
                                    <option value="">All Varieties</option>
                                    {varietyList.map(v => <option key={v._id} value={v._id}>{v.name}</option>)}
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="space-y-3">
                                <label className="text-sm text-slate-400">Price Range (Rs)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number" name="minPrice" placeholder="Min"
                                        value={filters.minPrice} onChange={handleFilterChange}
                                        className="w-full glass-input p-2 rounded-lg text-sm"
                                    />
                                    <input
                                        type="number" name="maxPrice" placeholder="Max"
                                        value={filters.maxPrice} onChange={handleFilterChange}
                                        className="w-full glass-input p-2 rounded-lg text-sm"
                                    />
                                </div>
                            </div>

                            {/* Location */}
                            <div className="space-y-3">
                                <label className="text-sm text-slate-400">Location / Country</label>
                                <div className="relative">
                                    <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="text" name="location" placeholder="e.g. Colombo"
                                        value={filters.location} onChange={handleFilterChange}
                                        className="w-full glass-input pl-9 p-2 rounded-lg text-sm"
                                    />
                                </div>
                            </div>

                            {/* Breeder */}
                            <div className="space-y-3">
                                <label className="text-sm text-slate-400">Breeder / Stall</label>
                                <div className="relative">
                                    <Store size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="text" name="breeder" placeholder="Stall Name"
                                        value={filters.breeder} onChange={handleFilterChange}
                                        className="w-full glass-input pl-9 p-2 rounded-lg text-sm"
                                    />
                                </div>
                            </div>

                            {/* Size */}
                            <div className="space-y-3">
                                <label className="text-sm text-slate-400">Size</label>
                                <input
                                    type="text" name="size" placeholder="e.g. 4 inches"
                                    value={filters.size} onChange={handleFilterChange}
                                    className="w-full glass-input p-2 rounded-lg text-sm"
                                />
                            </div>

                            {/* Stock Checkbox */}
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox" name="inStock"
                                    checked={filters.inStock} onChange={handleFilterChange}
                                    className="rounded border-slate-600 bg-slate-800 text-cyan-500 focus:ring-cyan-500/50"
                                />
                                <span className="text-sm text-slate-300">In Stock Only</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Results Grid */}
                <div className="lg:w-3/4">
                    <p className="text-slate-400 mb-4">{filteredListings.length} fish available</p>

                    {loading ? (
                        <div className="text-center py-20">Loading Marketplace...</div>
                    ) : filteredListings.length === 0 ? (
                        <div className="glass-panel p-10 text-center rounded-xl">
                            <h3 className="text-xl font-bold text-slate-300 mb-2">No matches found</h3>
                            <p className="text-slate-500">Try adjusting your filters to find what you're looking for.</p>
                            <button onClick={resetFilters} className="mt-4 text-cyan-400 hover:underline">Clear all filters</button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredListings.map(item => (
                                <div key={item._id} className="glass-card rounded-xl overflow-hidden group hover:bg-white/5 transition-colors">
                                    <div className="aspect-[4/3] bg-slate-800 relative">
                                        {item.images && item.images.length > 0 ? (
                                            <img src={item.images[0]} alt={item.species?.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-600">No Image</div>
                                        )}
                                        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs truncate max-w-[80%]">
                                            {item.stall?.location}
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">{item.species?.name}</h3>
                                                <p className="text-sm text-cyan-500/80 font-medium">{item.variety?.name}</p>
                                            </div>
                                            <span className="font-bold text-lg text-white">Rs.{item.price.retail}</span>
                                        </div>

                                        <div className="flex flex-wrap gap-2 text-xs mt-3">
                                            <span className="bg-slate-800 border border-white/5 px-2 py-1 rounded text-slate-300">
                                                <span className="text-cyan-500 font-bold">Size:</span> {item.size && !isNaN(item.size) ? `${item.size}"` : (item.size || 'N/A')}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
                                            <Store size={12} />
                                            <span className="truncate">{item.stall?.name}</span>
                                        </div>

                                        <Link to={`/listing/${item._id}`} className="w-full mt-4 glass-btn py-2 rounded-lg text-sm font-bold block text-center opacity-90 hover:opacity-100">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FishPool;
