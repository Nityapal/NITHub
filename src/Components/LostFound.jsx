import React from "react";
import { FaSearch, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const LostFound = () => {
  return (
    <section className="w-full py-24 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-10">Lost & Found</h2>

        {/* Two cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
          {/* I Lost Something */}
          <Link to="/lostfoundform"><div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition-all">
            <div className="flex justify-center mb-4">
              <div className="bg-fuchsia-600 text-white p-4 rounded-full">
                <FaPlus size={24} />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Lost or Found Something</h3>
            <p className="text-sm text-gray-600 mt-1">
              Post a lost/found item to help others.
            </p>
          </div></Link>

          {/* I Found Something */}
          <Link to="/explorelostfound"><div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition-all">
            <div className="flex justify-center mb-4">
              <div className="bg-fuchsia-600 text-white p-4 rounded-full">
                <FaSearch size={24} />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Explore Categories</h3>
            <p className="text-sm text-gray-600 mt-1">
              Find your dear ones belongings
            </p>
          </div></Link>
          
        </div>

        {/* Browse Button
        <button className="bg-fuchsia-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-fuchsia-700 transition">
          Browse All Items
        </button> */}
      </div>
    </section>
  );
};

export default LostFound;
