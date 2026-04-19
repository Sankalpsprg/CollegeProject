import React from 'react';
import { useNavigate } from 'react-router-dom';

function Hero() {
  const navigate = useNavigate(); // Page change karne ka engine

  return (
    <section className="bg-gradient-to-r from-red-50 to-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Drive Your Dream Vehicle Today
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            India's most trusted vehicle financing & leasing platform | Zero down payment | Instant approval in 24 hours
          </p>
          <div className="flex gap-4">
            {/* 1. Explore Vehicles Button - Ab yeh kaam karegi */}
            <button 
              onClick={() => navigate('/vehicles')}
              className="bg-red-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-red-700 transition"
            >
              Explore Vehicles
            </button>
            
            {/* 2. Calculate EMI Button - Yeh EMI page par le jayegi */}
            <button 
              onClick={() => navigate('/emi-calculator')}
              className="border-2 border-red-600 text-red-600 px-8 py-3 rounded-md text-lg font-semibold hover:bg-red-600 hover:text-white transition"
            >
              Calculate EMI
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <div className="text-red-600 text-3xl mb-3">💰</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Leasing</h3>
            <p className="text-gray-600">Choose from 12-60 months leasing options with easy renewal.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <div className="text-red-600 text-3xl mb-3">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Zero Down Payment</h3>
            <p className="text-gray-600">Start driving with ₹0 upfront payment on select vehicles.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <div className="text-red-600 text-3xl mb-3">✅</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Approval</h3>
            <p className="text-gray-600">Get approved in 24 hours with minimal documentation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;