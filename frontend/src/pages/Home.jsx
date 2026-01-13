import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const [listings, setListings] = useState([]);
    const [filteredListings, setFilteredListings] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async () => {
        try {
            const { data } = await axios.get('/listings');
            const listingsData = Array.isArray(data) ? data : [];
            setListings(listingsData);
            setFilteredListings(listingsData);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setListings([]);
            setFilteredListings([]);
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setSearch(query);
        const filtered = listings.filter(item =>
            item.species?.name.toLowerCase().includes(query) ||
            item.variety?.name.toLowerCase().includes(query) ||
            item.stall?.location.toLowerCase().includes(query)
        );
        setFilteredListings(filtered);
    };

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="text-center py-10">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Find Your Perfect Fish
                </h1>
                <p className="text-slate-400 text-lg mb-8">Discover rare breeds from top breeders near you</p>

                <div className="max-w-xl mx-auto relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        className="w-full glass-input pl-12 pr-4 py-4 rounded-full text-lg shadow-2xl shadow-cyan-500/10"
                        placeholder="Search species, varieties, or locations..."
                        value={search}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredListings.map(item => (
                        <div key={item._id} className="glass-card rounded-xl overflow-hidden group">
                            <div className="aspect-square bg-slate-800 relative">
                                {item.images && item.images.length > 0 ? (
                                    <img src={item.images[0]} alt={item.species?.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-600">No Image</div>
                                )}
                                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs">
                                    {item.stall?.location}
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-lg">{item.species?.name}</h3>
                                        <p className="text-sm text-cyan-400">{item.variety?.name}</p>
                                    </div>
                                    <span className="font-bold text-lg">Rs.{item.price.retail}</span>
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs text-slate-400 mt-4 border-t border-white/5 pt-3">
                                    <span className="bg-white/5 px-2 py-1 rounded text-slate-300">
                                        <span className="text-cyan-400 font-bold">Gender:</span> {item.gender}
                                    </span>
                                    <span className="bg-white/5 px-2 py-1 rounded text-slate-300">
                                        <span className="text-cyan-400 font-bold">Size:</span> {item.size && !isNaN(item.size) ? `${item.size}"` : item.size}
                                    </span>
                                    <span className="bg-white/5 px-2 py-1 rounded text-slate-300">
                                        <span className="text-cyan-400 font-bold">Age:</span> {item.age && !isNaN(item.age) ? `${item.age}mo` : item.age}
                                    </span>
                                </div>

                                <Link to={`/listing/${item._id}`} className="w-full mt-4 glass-btn py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity block text-center">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
