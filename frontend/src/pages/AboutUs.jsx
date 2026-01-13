import React from 'react';
import { Fish, Globe, Users, ShieldCheck } from 'lucide-react';

const AboutUs = () => {
    return (
        <div className="max-w-7xl mx-auto p-6 md:p-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
                    About FishPool
                </h1>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                    Connecting ornamental fish enthusiasts, breeders, and sellers in a unified, transparent marketplace.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-700"></div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Globe className="text-cyan-400" />
                        Our Mission
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        To revolutionize the ornamental fish industry by providing a digital platform that bridges the gap between local breeders and international buyers. We aim to ensure quality, transparency, and sustainability in every transaction.
                    </p>
                </div>
                <div className="glass-panel p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute bottom-0 left-0 p-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-700"></div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Users className="text-blue-400" />
                        Community First
                    </h2>
                    <p className="text-slate-400 leading-relaxed">
                        We believe in the power of community. FishPool supports small-scale breeders by giving them a global stage, while providing buyers with a diverse range of high-quality, ethically sourced aquatic life.
                    </p>
                </div>
            </div>

            <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-white mb-8">Why Choose FishPool?</h3>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-cyan-400">
                            <Fish size={24} />
                        </div>
                        <h4 className="font-bold mb-2">Diverse Varieties</h4>
                        <p className="text-sm text-slate-400">Access thousands of unique fish species and varieties directly from breeders.</p>
                    </div>
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400">
                            <ShieldCheck size={24} />
                        </div>
                        <h4 className="font-bold mb-2">Verified Sellers</h4>
                        <p className="text-sm text-slate-400">Every seller and stall is verified to ensure safe and authentic transactions.</p>
                    </div>
                    <div className="glass-card p-6 rounded-xl text-center">
                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-400">
                            <Globe size={24} />
                        </div>
                        <h4 className="font-bold mb-2">Global Reach</h4>
                        <p className="text-sm text-slate-400">Connecting the local fish market to the world with seamless technology.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
