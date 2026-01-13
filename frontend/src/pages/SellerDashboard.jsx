import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Store, Plus, Package, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const SellerDashboard = () => {
    const [stall, setStall] = useState(null);
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStallAndListings();
    }, []);

    const fetchStallAndListings = async () => {
        try {
            // Fetch Stall
            const stallRes = await axios.get('/stalls/me').catch(err => null);
            if (stallRes && stallRes.data) {
                setStall(stallRes.data);
                // Fetch Listings
                const listingsRes = await axios.get(`/listings/stall/${stallRes.data._id}`);
                setListings(listingsRes.data);
            }
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this listing?')) {
            try {
                await axios.delete(`/listings/${id}`);
                setListings(listings.filter(item => item._id !== id));
            } catch (error) {
                console.error("Failed to delete listing", error);
                alert("Failed to delete listing");
            }
        }
    };

    const handleDeleteStall = async () => {
        if (window.confirm('Are you sure you want to delete your stall? ALL your listings will be deleted permanently.')) {
            try {
                await axios.delete('/stalls/me');
                window.location.href = '/'; // Reload to home to reset state
            } catch (error) {
                console.error("Failed to delete stall", error);
                alert("Failed to delete stall");
            }
        }
    };

    if (loading) return <div className="p-10 text-center">Loading Seller Dashboard...</div>;

    if (!stall) {
        return (
            <div className="max-w-4xl mx-auto p-10 text-center glass-panel rounded-xl mt-10">
                <Store size={64} className="mx-auto text-cyan-400 mb-4" />
                <h2 className="text-3xl font-bold mb-4">You don't have a stall yet</h2>
                <p className="text-slate-400 mb-8">Start selling your fish by creating a stall today.</p>
                <Link to="/seller/create-stall" className="glass-btn px-8 py-3 rounded-lg text-lg">
                    Create My Stall
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        {stall.name}
                        <div className="flex gap-2 ml-4">
                            <Link to="/seller/edit-stall" className="text-sm text-slate-400 font-normal hover:text-cyan-400 border border-slate-700 px-3 py-1 rounded-full flex items-center gap-1">
                                <Edit size={12} /> Edit Stall
                            </Link>
                            <button onClick={handleDeleteStall} className="text-sm text-red-500/70 font-normal hover:text-red-500 border border-red-900/50 hover:border-red-500 px-3 py-1 rounded-full flex items-center gap-1">
                                <Trash2 size={12} /> Delete Stall
                            </button>
                        </div>
                    </h1>
                    <p className="text-slate-400">{stall.location}</p>
                </div>
                <Link to="/seller/create-listing" className="glass-btn px-6 py-2 rounded-lg flex items-center gap-2">
                    <Plus size={20} /> Add New Listing
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {listings.map(item => (
                    <div key={item._id} className="glass-card p-4 rounded-xl relative group">
                        <div className="aspect-video bg-slate-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
                            {item.images && item.images.length > 0 ? (
                                <img src={item.images[0]} alt={item.species?.name} className="w-full h-full object-cover" />
                            ) : (
                                <Package className="text-slate-600" size={32} />
                            )}

                            {/* Action Buttons Overlay */}
                            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Link to={`/seller/edit-listing/${item._id}`} className="bg-slate-900/80 p-2 rounded-full hover:bg-cyan-500 hover:text-white transition-colors">
                                    <Edit size={16} />
                                </Link>
                                <button onClick={() => handleDelete(item._id)} className="bg-slate-900/80 p-2 rounded-full hover:bg-red-500 hover:text-white transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold">{item.species?.name} - {item.variety?.name}</h3>
                        <div className="flex justify-between items-end mt-4 text-sm">
                            <div className="space-y-1">
                                <p className="text-slate-400">Stock: <span className="text-cyan-400">{item.quantity}</span></p>
                                <p className="text-slate-300"><span className="text-cyan-400 font-bold">Size:</span> {item.size && !isNaN(item.size) ? `${item.size}"` : item.size}</p>
                                <p className="text-slate-300"><span className="text-cyan-400 font-bold">Age:</span> {item.age && !isNaN(item.age) ? `${item.age}mo` : item.age}</p>
                                <p className="text-lg font-bold text-white mt-2">Rs. {item.price.retail}</p>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs ${item.status === 'available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {item.status}
                            </span>
                        </div>
                    </div>
                ))}
                {listings.length === 0 && (
                    <div className="col-span-full text-center py-10 text-slate-500">
                        No listings yet. Add some fish to your stall!
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellerDashboard;
