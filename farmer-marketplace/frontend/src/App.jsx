import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { PageLoader } from "./components/Loader";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MarketPlace from "./pages/MarketPlace";
import Profile from "./pages/Profile";
import Chat from "./pages/Chat";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetails from "./pages/ProductDetails";
import Onboarding from "./pages/Onboarding";
import NotFound from "./pages/NotFound";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 transition-colors duration-300">
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      <main className="flex-grow pt-20 px-4 md:px-10">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Farmer Only Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute allowedRoles="farmer">
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/add-product" 
            element={
              <ProtectedRoute allowedRoles="farmer">
                <AddProduct />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/edit-product/:id" 
            element={
              <ProtectedRoute allowedRoles="farmer">
                <EditProduct />
              </ProtectedRoute>
            } 
          />
          
          {/* Buyer Only Routes */}
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute allowedRoles="buyer">
                <Cart />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute allowedRoles="buyer">
                <Checkout />
              </ProtectedRoute>
            } 
          />
          
          {/* Both Farmer and Buyer Routes */}
          <Route 
            path="/marketplace" 
            element={
              <ProtectedRoute allowedRoles={["farmer", "buyer"]}>
                <MarketPlace />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute allowedRoles={["farmer", "buyer"]}>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/chat" 
            element={
              <ProtectedRoute allowedRoles={["farmer", "buyer"]}>
                <Chat />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/product/:id" 
            element={
              <ProtectedRoute allowedRoles={["farmer", "buyer"]}>
                <ProductDetails />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/onboarding" 
            element={
              <ProtectedRoute>
                <Onboarding />
              </ProtectedRoute>
            } 
          />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
