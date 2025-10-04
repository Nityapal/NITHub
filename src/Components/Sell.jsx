import React, { useState } from 'react';
import Navbar from './Navbar';

const Sell = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    sellerName: '',
    rollNumber: '',
    phoneNumber: '',
    category: '', // New field
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/sell', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log('Server response:', data);

      setFormData({
        title: '',
        description: '',
        price: '',
        sellerName: '',
        rollNumber: '',
        phoneNumber: '',
        category: '', // reset as well
      });

      alert('Item submitted successfully!');
    } catch (err) {
      console.error('Error submitting item:', err);
      alert(`Failed to submit item.: ${err.message}`);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white pt-24 pb-10 px-4">
        <div className="max-w-2xl mx-auto bg-white/50 backdrop-blur shadow-lg rounded-xl p-8 border border-white/30">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Sell an Item</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Other input fields remain unchanged */}

            {/* New: Category Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                required
              >
                <option value="">Select a category</option>
                <option value="Books">Books</option>
                <option value="Instruments">Instruments</option>
                <option value="Stationery">Stationery</option>
                <option value="Hostel Essentials">Hostel Essentials</option>
                <option value="Clothes">Clothes</option>
                <option value="Others">Others</option>
              </select>
            </div>

            {/* Existing fields */}
            {/* ...title, description, price, sellerName, rollNumber, phoneNumber inputs... */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Item Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Enter item title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                rows="4"
                placeholder="Enter description"
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Enter price"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
              <input
                type="text"
                name="sellerName"
                value={formData.sellerName}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number *</label>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Enter your roll number"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Enter phone number"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Publish Item
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Sell;
