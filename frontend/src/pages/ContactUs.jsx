import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Placeholder for actual submission logic
        alert("Thank you for contacting us! We'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="max-w-7xl mx-auto p-6 md:p-12">
            <h1 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Get in Touch
            </h1>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="glass-panel p-8 rounded-2xl">
                        <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/5 rounded-lg text-cyan-400">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-slate-200">Email Us</h4>
                                    <p className="text-slate-400">support@fishpool.com</p>
                                    <p className="text-slate-400">info@fishpool.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/5 rounded-lg text-green-400">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-slate-200">Call Us</h4>
                                    <p className="text-slate-400">+94 77 123 4567</p>
                                    <p className="text-slate-400">+94 11 234 5678</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/5 rounded-lg text-purple-400">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-slate-200">Visit Us</h4>
                                    <p className="text-slate-400">123 Aqua Lane, Marine Drive</p>
                                    <p className="text-slate-400">Colombo 03, Sri Lanka</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="glass-panel p-8 rounded-2xl">
                    <h3 className="text-xl font-bold text-white mb-6">Send us a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm text-slate-400 mb-2">Your Name</label>
                            <input
                                type="text"
                                required
                                className="w-full glass-input p-3 rounded-lg"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-2">Email Address</label>
                            <input
                                type="email"
                                required
                                className="w-full glass-input p-3 rounded-lg"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-2">Message</label>
                            <textarea
                                required
                                className="w-full glass-input p-3 rounded-lg h-32"
                                placeholder="How can we help you?"
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>
                        <button type="submit" className="w-full glass-btn py-3 rounded-lg font-bold flex items-center justify-center gap-2">
                            <Send size={18} /> Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
