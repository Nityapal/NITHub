import React from 'react'
import { FaPlus, FaThLarge } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Rent = () => {
  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-5xl w-full text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-12">Rent Section</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Publish Item */}
            <Link to="/publishrent"><div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
                <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-tr from-purple-500 to-fuchsia-600 text-white p-5 rounded-full shadow-md">
                    <FaPlus size={28} />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Publish an Item for Rent</h3>
            <p className="text-gray-600">
              List your item to rent it out to fellow students easily and safely.
            </p>
          </div>
          </Link>

          {/* Browse Items */}
          <Link to="/browserent"><div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-tr from-purple-500 to-fuchsia-600 text-white p-5 rounded-full shadow-md">
                <FaThLarge size={28} />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Browse Rental Items</h3>
            <p className="text-gray-600">
              Find available items for rent from your college mates anytime.
            </p>
          </div></Link>
        </div>
      </div>
    </section>
  )
}

export default Rent
