'use client';
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/home.jpg"
        alt="Mobile Home"
        className="w-middle h-64 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">Welcome to Online Mobile Market</h1>
      <p className="text-gray-600 mt-4 max-w-xl mx-auto">
        Find the latest smartphones at unbeatable prices. Browse and shop your favorite mobile brands from the comfort of your home.
      </p>
    </div>
  );
};

export default HomePage;
