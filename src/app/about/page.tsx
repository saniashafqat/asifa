'use client';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/about.jpg"
        alt="About Us"
        className="w-middle h-80 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-blue-800">About Online Mobile Market</h1>
      <p className="text-gray-600 mt-4 max-w-xl mx-auto px-4">
        Online Mobile Market is a trusted platform where customers can explore a wide range of smartphones 
        from top brands like Samsung, Apple, Xiaomi, and more. We aim to provide the best prices, quick delivery, 
        and a smooth online shopping experience. Whether you need a budget phone or a flagship device, we’ve got you covered.
      </p>
    </div>
  );
};

export default AboutPage;
