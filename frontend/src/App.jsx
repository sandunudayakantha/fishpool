import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import SellerDashboard from './pages/SellerDashboard';
import CreateStall from './pages/CreateStall';
import CreateListing from './pages/CreateListing';
import ProtectedLayout from './layouts/ProtectedLayout';
import Home from './pages/Home';
import FishPool from './pages/FishPool';
import ListingDetails from './pages/ListingDetails';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import RequestSpecies from './pages/RequestSpecies';
import StallProfile from './pages/StallProfile';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-900 text-white">
        <Navbar />
        <div className="pt-20"> {/* Padding for fixed navbar */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/fish-pool" element={<FishPool />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/listing/:id" element={<ListingDetails />} />
            <Route path="/stalls/:id" element={<StallProfile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedLayout allowedRoles={['superadmin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>

            <Route element={<ProtectedLayout />}>
              <Route path="/seller/dashboard" element={<SellerDashboard />} />
              <Route path="/seller/create-stall" element={<CreateStall />} />
              <Route path="/seller/edit-stall" element={<CreateStall />} />
              <Route path="/seller/create-listing" element={<CreateListing />} />
              <Route path="/seller/edit-listing/:id" element={<CreateListing />} />
              <Route path="/profile" element={<Profile />} /> {/* Added Profile route */}
              <Route path="/request-species" element={<RequestSpecies />} />
            </Route>

          </Routes>
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;
