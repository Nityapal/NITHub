import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import homebg from '../assets/homebg.jpg';

const Home = () => {
  return (
    <div
      className="relative h-screen w-full bg-fixed bg-center bg-cover"
      style={{ backgroundImage: `url(${homebg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1 className="text-7xl md:text-9xl font-extrabold tracking-wide mb-4">
          <span className= "text-blue-200">NITH</span>ub
        </h1>
        <p className="text-lg md:text-xl font-light text-white/90 max-w-md">
          Lost? Broke? Need a Ride? We Got You!
        </p>
      </div>

      {/* Social icons */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col items-center gap-4 z-10">
        <FaFacebookF className="text-white text-lg cursor-pointer hover:scale-110 transition" />
        <FaTwitter className="text-white text-lg cursor-pointer hover:scale-110 transition" />
        <FaInstagram className="text-white text-lg cursor-pointer hover:scale-110 transition" />
      </div>
    </div>
  );
};

export default Home;
