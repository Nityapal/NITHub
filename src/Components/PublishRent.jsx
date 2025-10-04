import React, { useState } from 'react';

const PublishRent = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    fromDate: '',
    toDate: '',
    condition: 'Like New',
    deposit: '',
    name: '',
    rollNumber: '',
    phone: '',
    hostel: '',
    contactTime: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log('Form Submitted:', formData);
  //   // TODO: Add form submission logic (API or database)
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = { ...formData };
    formDataToSend.image = formData.image?.name || ''; // Just storing filename

    try {
      const res = await fetch('http://localhost:5000/api/rent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formDataToSend),
      });

      if (res.ok) {
        alert('Item submitted successfully!');
        setFormData({
          title: '', description: '', price: '', fromDate: '', toDate: '',
          condition: 'Like New', deposit: '', name: '', rollNumber: '',
          phone: '', hostel: '', contactTime: '', image: null,
        });
      } else {
        alert(`Error submitting item: ${err.message}`);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Server error');
    }
  };


  return (
    <section className="min-h-screen bg-gray-50 py-16 px-4 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Publish an Item for Rent</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="text" name="title" placeholder="Item Title *" required onChange={handleChange} className="w-full p-3 border rounded" />

          <textarea name="description" placeholder="Description *" required onChange={handleChange} className="w-full p-3 border rounded" rows={4} />

          <input type="file" name="image" accept="image/*" required onChange={handleChange} className="w-full p-3 border rounded" />

          <input type="number" name="price" placeholder="Rent Price (₹/day) *" required onChange={handleChange} className="w-full p-3 border rounded" />

          <div className="flex gap-4">
            <input type="date" name="fromDate" required onChange={handleChange} className="w-full p-3 border rounded" />
            <input type="date" name="toDate" required onChange={handleChange} className="w-full p-3 border rounded" />
          </div>

          <select name="condition" onChange={handleChange} className="w-full p-3 border rounded">
            <option>New</option>
            <option selected>Like New</option>
            <option>Used</option>
          </select>

          <input type="number" name="deposit" placeholder="Deposit Amount (₹)" onChange={handleChange} className="w-full p-3 border rounded" />

          <input type="text" name="name" placeholder="Your Name *" required onChange={handleChange} className="w-full p-3 border rounded" />

          <input type="text" name="rollNumber" placeholder="Roll Number *" required onChange={handleChange} className="w-full p-3 border rounded" />

          <input type="tel" name="phone" placeholder="Phone Number *" required onChange={handleChange} className="w-full p-3 border rounded" />

          <input type="text" name="hostel" placeholder="Hostel/Block Name" onChange={handleChange} className="w-full p-3 border rounded" />

          <select name="contactTime" onChange={handleChange} className="w-full p-3 border rounded">
            <option value="">Preferred Contact Time</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>

          <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded hover:bg-purple-700 transition">
            Publish Item
          </button>
        </form>
      </div>
    </section>
  );
};

export default PublishRent;
