import React from 'react';
import Navbar from './Navbar';

const Carpool = () => {
  return (
    <>
      <Navbar />
      <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-white to-blue-100">
        <div className="text-center px-4">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">🚗 Carpool Coming Soon!</h1>
          <p className="text-lg text-gray-600">
            We're working hard to bring you this feature. Stay tuned!
          </p>
        </div>
      </div>
    </>
  );
};

export default Carpool;
