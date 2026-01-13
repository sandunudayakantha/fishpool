import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

const StallProfile = () => {
    const { id } = useParams();
    const [stall, setStall] = useState(null);
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStallData();
    }, [id]);

    const fetchStallData = async () => {
        try {
            const stallRes = await axios.get(`/stalls/${id}`);
            setStall(stallRes.data);

            const listingsRes = await axios.get(`/listings/stall/${id}`);
            setListings(listingsRes.data);

            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch stall data");
            setLoading(false);
        }
    }

    if (loading) return <div className="p-10 text-center">Loading Stall...</div>;
    if (!stall) return <div className="p-10 text-center">Stall not found</div>;

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="glass-panel p-8 rounded-xl mb-8">
                <h1 className="text-4xl font-bold mb-2">{stall.name}</h1>
                <p className="text-xl text-slate-300 mb-4">{stall.description}</p>

                <div className="flex flex-wrap gap-6 text-slate-400">
                    <div className="flex items-center gap-2">
                        <MapPin className="text-cyan-400" size={20} />
                        <span>{stall.location}</span>
                    </div>
                    {stall.owner?.contact?.phone && (
                        <div className="flex items-center gap-2">
                            <Phone className="text-green-400" size={20} />
                            <span>{stall.owner.contact.phone}</span>
                        </div>
                    )}
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6">Available Fish</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {listings.map(item => (
                    <div key={item._id} className="glass-card rounded-xl overflow-hidden p-4">
                        <div className="aspect-square bg-slate-800 rounded mb-4">
                            {item.images && item.images.length > 0 ? (
                                <img src={item.images[0]} alt={item.species?.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-600">No Image</div>
                            )}
                        </div>
                        <h3 className="font-bold text-lg">{item.species?.name}</h3>
                        <p className="text-sm text-cyan-400 mb-2">{item.variety?.name}</p>
                        <div className="flex justify-between items-center font-bold">
                            <span>Rs.{item.price.retail}</span>
                            <span className={`text-xs px-2 py-1 rounded ${item.status === 'available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {item.status}
                            </span>
                        </div>
                    </div>
                ))}
                {listings.length === 0 && <p className="text-slate-500">No listings available.</p>}
            </div>
        </div>
    );
};

export default StallProfile;
