// import React from 'react';

// const ExploreLostFound = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <p className="text-center text-gray-600 text-lg">
//         Currently empty. Please check back soon!
//       </p>
//     </div>
//   );
// };

// export default ExploreLostFound;

import React, { useEffect, useState } from 'react';

const ExploreLostFound = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/lostfound')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('Error fetching:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Explore Lost & Found Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div key={index} className="bg-white shadow-md rounded-xl p-4">
            <h3 className="text-lg font-bold text-gray-800 mb-2">{item.itemName}</h3>
            <p className="text-sm text-gray-600 mb-1"><strong>Type:</strong> {item.type}</p>
            <p className="text-sm text-gray-600 mb-1"><strong>Description:</strong> {item.description}</p>
            <p className="text-sm text-gray-600 mb-1"><strong>Date:</strong> {item.date}</p>
            <p className="text-sm text-gray-600 mb-1"><strong>Location:</strong> {item.location}</p>
            <p className="text-sm text-gray-600 mb-1"><strong>Contact:</strong> {item.contactName} ({item.rollNumber})</p>
            <p className="text-sm text-gray-600"><strong>Phone:</strong> {item.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreLostFound;
