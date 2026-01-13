import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Ruler, Calendar, Bug, Activity, DollarSign, Package, Video, Store } from 'lucide-react';

const ListingDetails = () => {
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeMedia, setActiveMedia] = useState({ type: 'image', src: '' });

    const formatAge = (val) => (!val ? "N/A" : !isNaN(val) ? `${val} months` : val);
    const formatSize = (val) => (!val ? "N/A" : !isNaN(val) ? `${val} inches` : val);

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const { data } = await axios.get(`/listings/${id}`); // Assuming /listings/:id is public as per previous changes
                setListing(data);
                if (data.images && data.images.length > 0) {
                    setActiveMedia({ type: 'image', src: data.images[0] });
                }
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch listing", error);
                setLoading(false);
            }
        };

        fetchListing();
    }, [id]);

    if (loading) return <div className="text-center py-20 text-xl text-slate-400">Loading details...</div>;
    if (!listing) return <div className="text-center py-20 text-xl text-red-400">Listing not found.</div>;

    const handleThumbnailClick = (src, type) => {
        setActiveMedia({ type, src });
    };

    return (
        <div className="max-w-7xl mx-auto p-6">
            <Link to="/" className="inline-flex items-center text-slate-400 hover:text-cyan-400 mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-2" /> Back to Listings
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Media Gallery */}
                <div className="space-y-4">
                    <div className="aspect-video bg-slate-800 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-cyan-500/5 relative">
                        {activeMedia.type === 'image' ? (
                            activeMedia.src ? (
                                <img src={activeMedia.src} alt={listing.species?.name} className="w-full h-full object-contain" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-600">
                                    <Package size={64} />
                                </div>
                            )
                        ) : (
                            <video src={activeMedia.src} controls className="w-full h-full bg-black" />
                        )}
                    </div>

                    {/* Thumbnails */}
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {listing.images?.map((img, index) => (
                            <button
                                key={index}
                                onClick={() => handleThumbnailClick(img, 'image')}
                                className={`w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${activeMedia.src === img ? 'border-cyan-400' : 'border-transparent hover:border-white/30'}`}
                            >
                                <img src={img} alt={`Thumbnail ${index}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                        {listing.video && (
                            <button
                                onClick={() => handleThumbnailClick(listing.video, 'video')}
                                className={`w-24 h-16 rounded-lg overflow-hidden border-2 bg-slate-800 flex items-center justify-center transition-all ${activeMedia.type === 'video' ? 'border-cyan-400' : 'border-transparent hover:border-white/30'}`}
                            >
                                <Video size={24} className="text-slate-400" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Details */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                            {listing.species?.name}
                        </h1>
                        <p className="text-xl text-cyan-400 mt-2 font-medium">{listing.variety?.name}</p>
                        <div className="flex flex-col gap-2 mt-4 text-slate-400">
                            <div className="flex items-center gap-2">
                                <Store size={18} />
                                <span>{listing.stall?.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={18} />
                                <span>Address: {listing.stall?.location}</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-xl space-y-4">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                            <span className="text-slate-400">Retail Price</span>
                            <span className="text-3xl font-bold text-white">Rs. {listing.price?.retail}</span>
                        </div>
                        {listing.price?.wholesale > 0 && (
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Wholesale</span>
                                <span className="text-xl font-semibold text-green-400">Rs. {listing.price?.wholesale}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5">
                            <div className={`w-3 h-3 rounded-full ${listing.status === 'available' ? 'bg-green-500' : 'bg-red-500'}`} />
                            <span className="uppercase text-sm tracking-wider font-semibold text-slate-300">
                                {listing.status === 'available' ? 'In Stock' : 'Out of Stock'}
                            </span>
                            <span className="text-slate-500 text-sm">({listing.quantity} available)</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-4 rounded-lg flex flex-col justify-center">
                            <p className="font-semibold text-lg text-slate-200">
                                <span className="text-cyan-400 text-sm uppercase tracking-wider block mb-1">Size</span>
                                {formatSize(listing.size)}
                            </p>
                        </div>
                        <div className="glass-card p-4 rounded-lg flex flex-col justify-center">
                            <p className="font-semibold text-lg text-slate-200">
                                <span className="text-cyan-400 text-sm uppercase tracking-wider block mb-1">Age</span>
                                {formatAge(listing.age)}
                            </p>
                        </div>
                        <div className="glass-card p-4 rounded-lg flex flex-col justify-center">
                            <p className="font-semibold text-lg text-slate-200 capitalize">
                                <span className="text-cyan-400 text-sm uppercase tracking-wider block mb-1">Gender</span>
                                {listing.gender}
                            </p>
                        </div>
                        <div className="glass-card p-4 rounded-lg flex flex-col justify-center">
                            <p className="font-semibold text-lg text-slate-200 capitalize">
                                <span className="text-cyan-400 text-sm uppercase tracking-wider block mb-1">Diet</span>
                                {listing.feedingDetails?.foodType || "N/A"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingDetails;
