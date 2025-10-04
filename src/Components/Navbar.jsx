import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/30 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-800 tracking-wide">
          <Link to="/">NITH<span className="text-gray-800">ub</span></Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium text-gray-800">
        <Link to="/categories"><li className="hover:text-blue-700 transition cursor-pointer">Buy</li></Link>
          <Link to="/sell"><li className="hover:text-blue-700 transition cursor-pointer">Sell</li></Link>
          <Link to="/rent"><li className="hover:text-blue-700 transition cursor-pointer">Rent</li></Link>
          <Link to="/lostfound"><li className="hover:text-blue-700 transition cursor-pointer">Lost&Found</li></Link>
          <Link to="/carpool"><li className="hover:text-blue-700 transition cursor-pointer">Carpool</li></Link>
          <li className="hover:text-blue-700 transition cursor-pointer">Fresher's Guide</li>
        </ul>

        {/* Contact button - visible on desktop */}
        <Link to="/loginregister">
        <button className="hidden md:block ml-6 bg-white text-blue-800 font-semibold px-4 py-2 rounded-full border border-blue-800 hover:bg-blue-800 hover:text-white transition">
          Profile
        </button>
        </Link>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden text-2xl text-blue-900 cursor-pointer" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/80 backdrop-blur px-6 py-4 space-y-4 text-gray-800 shadow-md">
          <ul className="flex flex-col space-y-4 text-base font-medium">
            <li className="hover:text-blue-700 transition cursor-pointer">Home</li>
            <li className="hover:text-blue-700 transition cursor-pointer">Categories</li>
            <li className="hover:text-blue-700 transition cursor-pointer">Lost&Found</li>
            <li className="hover:text-blue-700 transition cursor-pointer">Guidelines</li>
          </ul>
          
            <button className="w-full bg-blue-800 text-white font-semibold py-2 rounded-full mt-4 hover:bg-blue-700 transition">
              Profile
            </button>
          
        </div>
      )}
    </nav>
  );
};

export default Navbar;
