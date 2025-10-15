import React from "react";
import { Link } from "react-router-dom";
import farmerImg from "../assets/farmer-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 md:pt-24 lg:pt-28">
      {/* Enhanced Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-30 animate-float-slow"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-float-medium"></div>
      <div className="absolute top-1/2 left-1/4 w-60 h-60 bg-emerald-100 rounded-full blur-3xl opacity-20 animate-float-slow"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full ${
              i % 3 === 0 ? 'bg-green-400' : i % 3 === 1 ? 'bg-yellow-400' : 'bg-emerald-300'
            } opacity-40 animate-float`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16 xl:gap-20 relative z-10">
        
        {/* Left Content */}
        <div className="text-center lg:text-left max-w-2xl lg:max-w-none lg:w-1/2 flex flex-col items-center gap-3 lg:items-start">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-green-100/80 backdrop-blur-sm border border-green-200 rounded-full px-4 py-2 mb-6 lg:mb-8">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-800 font-medium text-sm">🌿 Fresh from the farm to you</span>
          </div>

          {/* Main Heading - Increased size */}
          <h1 className="text-5xl sm:text-5xl lg:text-6xl xl:text-6xl font-black text-gray-900 leading-tight mb-8 lg:mb-10">
            Connecting{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                Farmers
              </span>
              <div className="absolute bottom-2 left-0 w-full h-3 bg-green-200/40 -rotate-1 -z-0"></div>
            </span>{" "}
            &{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-yellow-500 to-yellow-700 bg-clip-text text-transparent">
                Buyers
              </span>
              <div className="absolute bottom-2 left-0 w-full h-3 bg-yellow-200/40 rotate-1 -z-0"></div>
            </span>{" "}
            Directly
          </h1>

          {/* Description - Increased size and better spacing */}
          <p className="text-xl sm:text-2xl lg:text-2xl text-gray-700 mb-12 lg:mb-14 leading-relaxed max-w-3xl">
            Empowering agriculture with technology — sell your crops, discover
            fresh produce, and connect instantly with trusted buyers and sellers
            across the region. No middlemen, just pure farm-to-table experience.
          </p>

          {/* Stats - Better spacing */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-8 lg:gap-10 mb-12 lg:mb-14">
            {[
              { number: "10K+", label: "Active Farmers" },
              { number: "50K+", label: "Products" },
              { number: "100+", label: "Cities" }
            ].map((stat, index) => (
              <div key={index} className="text-center lg:text-left">
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-base text-gray-600 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Enhanced Buttons - Better padding and spacing */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-5 lg:gap-6 w-full mt-4">
            <Link
              to="/login"
              className="group relative bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white px-10 sm:px-14 py-5 lg:py-6 rounded-2xl font-bold shadow-2xl shadow-green-500/25 hover:shadow-green-600/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden min-w-[220px] text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-green-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              <span className="relative z-10 flex items-center justify-center gap-3 text-lg font-semibold">
                🌱 Join as Farmer
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </Link>

            <Link
              to="/marketplace"
              className="group relative bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-green-900 px-10 sm:px-14 py-5 lg:py-6 rounded-2xl font-bold shadow-2xl shadow-yellow-500/25 hover:shadow-yellow-600/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden min-w-[220px] text-center border border-yellow-300/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              <span className="relative z-10 flex items-center justify-center gap-3 text-lg font-semibold">
                🛒 Explore Marketplace
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end w-full lg:w-1/2 relative">
          <div className="relative">
            {/* Image Container with Enhanced Effects */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <img
                src={farmerImg}
                alt="Happy farmer showcasing fresh produce"
                className="w-full max-w-2xl rounded-3xl transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-green-200/50 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-lg">🌾</span>
                </div>
                <div>
                  <div className="font-bold text-green-900">Fresh Daily</div>
                  <div className="text-sm text-gray-600">Direct from farms</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-yellow-200/50 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-yellow-600 text-lg">🚚</span>
                </div>
                <div>
                  <div className="font-bold text-yellow-900">Fast Delivery</div>
                  <div className="text-sm text-gray-600">Across region</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-green-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      {/* Add custom animations to tailwind config */}
      
    </section>
  );
};

export default HeroSection;