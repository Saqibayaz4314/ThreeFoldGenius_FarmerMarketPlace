import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaUser,
  FaComments,
  FaShoppingBag,
  FaTractor,
  FaSeedling,
  FaLeaf,
  FaHome,
  FaChartLine,
  FaShoppingCart,
  FaSignOutAlt
} from "react-icons/fa";
import { getCurrentUser, logoutUser } from "../services/authService";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get current user
  const user = getCurrentUser();
  const isLoggedIn = !!user;
  const userRole = user?.role; // "farmer" or "buyer"

  // Handle logout
  const handleLogout = () => {
    logoutUser();
    navigate("/");
    setMenuOpen(false);
  };

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActiveRoute = (path) => location.pathname === path;

  // Navigation items based on user role
  const getNavItems = () => {
    const commonItems = [
      { 
        to: "/", 
        label: "Home", 
        icon: <FaHome size={16} />,
        roles: ["farmer", "buyer", null] // null means public (not logged in)
      },
      { 
        to: "/marketplace", 
        label: "Marketplace", 
        icon: <FaShoppingBag size={16} />,
        roles: ["farmer", "buyer"]
      },
      { 
        to: "/chat", 
        label: "Chat", 
        icon: <FaComments size={16} />,
        badge: 3,
        roles: ["farmer", "buyer"]
      },
    ];

    const farmerItems = [
      {
        to: "/dashboard",
        label: "Dashboard",
        icon: <FaChartLine size={16} />,
        roles: ["farmer"]
      },
    ];

    const buyerItems = [
      {
        to: "/cart",
        label: "Cart",
        icon: <FaShoppingCart size={16} />,
        roles: ["buyer"]
      },
    ];

    // Combine items based on user role
    if (userRole === "farmer") {
      return [...commonItems, ...farmerItems];
    } else if (userRole === "buyer") {
      return [...commonItems, ...buyerItems];
    } else {
      // Not logged in - show only public items
      return commonItems.filter(item => item.roles.includes(null));
    }
  };

  const navItems = getNavItems();

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-green-100/60"
            : "bg-white/90 backdrop-blur-lg shadow-sm border-b border-green-100/40"
        }`}
      >
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 rounded-xl transition-all duration-300 ${
                menuOpen 
                  ? "bg-green-100 text-green-700" 
                  : "text-green-700 hover:bg-green-50"
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group transition-all duration-300 hover:scale-105"
            >
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-2 rounded-xl shadow-lg group-hover:shadow-green-300/40 transition-all duration-300">
                <FaTractor className="text-white text-xl" />
              </div>
              
              <div className="flex flex-col sm:flex-row sm:gap-2 leading-tight">
                <span className="font-black text-3xl tracking-tight bg-gradient-to-r from-green-900 to-green-800 bg-clip-text text-transparent">
                  Farmer
                </span>
                <span className="font-bold text-3xl tracking-wide bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                  Market
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 group ${
                  isActiveRoute(item.to)
                    ? "text-green-700 bg-green-50 border border-green-200 shadow-sm"
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50/80"
                }`}
              >
                <span
                  className={`transition-colors duration-300 ${
                    isActiveRoute(item.to) ? "text-green-600" : "text-gray-500 group-hover:text-green-600"
                  }`}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
                
                {/* Notification Badge */}
                {item.badge && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}

            {/* Conditional Profile Link */}
            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 group ${
                    isActiveRoute("/profile")
                      ? "text-green-700 bg-green-50 border border-green-200 shadow-sm"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50/80"
                  }`}
                >
                  <FaUser size={16} />
                  <span>Profile</span>
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border border-red-200"
                  aria-label="Logout"
                >
                  <FaSignOutAlt size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-green-400/30 hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            )}
          </div>

          {/* Mobile Get Started Button when not logged in */}
          {!isLoggedIn && (
            <div className="lg:hidden">
              <Link
                to="/login"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-green-400/30"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden bg-white border-t border-green-100 transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
          }`}
        >
          <div className="px-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                  isActiveRoute(item.to)
                    ? "bg-green-100 text-green-700 border border-green-200"
                    : "text-gray-700 hover:bg-green-50"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                <span
                  className={`transition-colors duration-300 ${
                    isActiveRoute(item.to) ? "text-green-700" : "text-green-600"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
                
                {/* Mobile Badge */}
                {item.badge && (
                  <span className="ml-auto w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}

            {/* Conditional Mobile Profile Link */}
            {isLoggedIn && (
              <>
                <Link
                  to="/profile"
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                    isActiveRoute("/profile")
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "text-gray-700 hover:bg-green-50"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  <FaUser size={16} />
                  <span className="font-medium">Profile</span>
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all duration-300 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 w-full"
                >
                  <FaSignOutAlt size={16} />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            )}

            {/* Mobile Get Started Button when not logged in */}
            {!isLoggedIn && (
              <div className="pt-2">
                <Link
                  to="/login"
                  className="block bg-gradient-to-r from-green-500 to-green-600 text-white p-3 rounded-xl font-semibold text-center transition-all duration-300 hover:shadow-lg hover:shadow-green-400/30"
                  onClick={() => setMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>
    </>
  );
};

export default Navbar;